package pluginutil

import (
	"fmt"
	"slices"
	"strings"
)

func MustNotBeEmpty(field, value string) error {
	if strings.TrimSpace(value) == "" {
		return fmt.Errorf("%s is required", field)
	}
	return nil
}

func ValidateRequired(fields map[string]any) error {
	for key, value := range fields {
		if value == nil {
			return fmt.Errorf("%s is required", key)
		}
		if s, ok := value.(string); ok {
			if err := MustNotBeEmpty(key, s); err != nil {
				return err
			}
		}
	}
	return nil
}

func ValidateEnum(field, value string, allowed []string) error {
	if !slices.Contains(allowed, value) {
		return fmt.Errorf("invalid %s", field)
	}
	return nil
}
