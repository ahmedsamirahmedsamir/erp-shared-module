package pluginutil

import (
	"database/sql"
	"errors"
	"fmt"
	"net/http/httptest"
	"reflect"
	"testing"

	"github.com/DATA-DOG/go-sqlmock"
	"github.com/jmoiron/sqlx"
)

func TestQueryBindings(t *testing.T) {
	b := NewQueryBuilder("SELECT id FROM products WHERE active")
	b.AddOptionalCondition("id = $%d", "")
	b.AddCondition("(sku ILIKE $%d OR name ILIKE $%d)", "%book%")
	b.AddOptionalCondition("category = $%d", "books")
	q, args := b.Build()
	if q != "SELECT id FROM products WHERE active AND (sku ILIKE $1 OR name ILIKE $1) AND category = $2" || !reflect.DeepEqual(args, []any{"%book%", "books"}) {
		t.Fatal(q, args)
	}
}
func TestTransactions(t *testing.T) {
	db, mock, err := sqlmock.New()
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	conn := sqlx.NewDb(db, "sqlmock")
	mock.ExpectBegin()
	mock.ExpectCommit()
	if err := WithTransaction(conn, func(*sqlx.Tx) error { return nil }); err != nil {
		t.Fatal(err)
	}
	failed := errors.New("failure")
	mock.ExpectBegin()
	mock.ExpectRollback()
	if err := WithTransaction(conn, func(*sqlx.Tx) error { return failed }); !errors.Is(err, failed) {
		t.Fatal(err)
	}
	if err := mock.ExpectationsWereMet(); err != nil {
		t.Fatal(err)
	}
	if !IsNoRows(fmt.Errorf("wrapped: %w", sql.ErrNoRows)) || IsNoRows(failed) {
		t.Fatal("row error classification")
	}
}
func TestResponses(t *testing.T) {
	w := httptest.NewRecorder()
	WriteCreated(w, map[string]int{"id": 42})
	if w.Code != 201 || w.Header().Get("Content-Type") != "application/json" || w.Body.String() != `{"id":42}` {
		t.Fatal(w)
	}
	w = httptest.NewRecorder()
	WriteBadRequest(w, "invalid")
	if w.Code != 400 || w.Body.String() != `{"error":"invalid"}` {
		t.Fatal(w)
	}
	w = httptest.NewRecorder()
	WriteSuccess(w, make(chan int))
	if w.Code != 500 {
		t.Fatal(w)
	}
}
func TestValidation(t *testing.T) {
	if ValidateRequired(map[string]any{"name": " "}) == nil || ValidateRequired(map[string]any{"name": "ok"}) != nil {
		t.Fatal("required")
	}
	if ValidateEnum("type", "bad", []string{"valid"}) == nil || ValidateEnum("type", "valid", []string{"valid"}) != nil {
		t.Fatal("enum")
	}
}
