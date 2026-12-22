// Package cache implements a tiny TTL cache.
package cache

import (
	"errors"
	"fmt"
	"sync"
	"time"
)

const defaultTTL = 5 * time.Minute

var ErrMissing = errors.New("cache: key not found")

type entry[V any] struct {
	value   V
	expires time.Time
}

// Cache is safe for concurrent use.
type Cache[K comparable, V any] struct {
	mu    sync.RWMutex
	items map[K]entry[V]
}

func New[K comparable, V any]() *Cache[K, V] {
	return &Cache[K, V]{items: make(map[K]entry[V])}
}

func (c *Cache[K, V]) Get(key K) (V, error) {
	c.mu.RLock()
	defer c.mu.RUnlock()
	e, ok := c.items[key]
	if !ok || time.Now().After(e.expires) {
		var zero V
		return zero, fmt.Errorf("get %v: %w", key, ErrMissing)
	}
	return e.value, nil
}

func (c *Cache[K, V]) Set(key K, v V) {
	c.mu.Lock()
	c.items[key] = entry[V]{value: v, expires: time.Now().Add(defaultTTL)}
	c.mu.Unlock()
}
