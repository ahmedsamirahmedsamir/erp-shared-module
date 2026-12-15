package pluginutil

import (
	"database/sql"
	"errors"
	"strconv"
	"strings"

	"github.com/jmoiron/sqlx"
)

func IsNoRows(err error) bool { return errors.Is(err, sql.ErrNoRows) }

func WithTransaction(db *sqlx.DB, run func(*sqlx.Tx) error) error {
	tx, err := db.Beginx()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if err := run(tx); err != nil {
		return err
	}
	return tx.Commit()
}

type QueryBuilder struct {
	query string
	args  []any
}

func NewQueryBuilder(base string) *QueryBuilder { return &QueryBuilder{query: base} }

// AddCondition binds one value to every $%d in a trusted SQL fragment.
func (b *QueryBuilder) AddCondition(fragment string, value any) {
	b.args = append(b.args, value)
	b.query += " AND " + strings.ReplaceAll(fragment, "$%d", "$"+strconv.Itoa(len(b.args)))
}
func (b *QueryBuilder) AddOptionalCondition(fragment, value string) {
	if value != "" {
		b.AddCondition(fragment, value)
	}
}
func (b *QueryBuilder) Build() (string, []any) { return b.query, b.args }
