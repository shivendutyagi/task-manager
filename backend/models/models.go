package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

// ─── User ────────────────────────────────────────────────────────────────────

type User struct {
	ID        primitive.ObjectID `bson:"_id,omitempty"  json:"id"`
	Name      string             `bson:"name"           json:"name"     binding:"required"`
	Email     string             `bson:"email"          json:"email"    binding:"required,email"`
	Password  string             `bson:"password"       json:"-"`
	CreatedAt time.Time          `bson:"created_at"     json:"created_at"`
}

type RegisterInput struct {
	Name     string `json:"name"     binding:"required"`
	Email    string `json:"email"    binding:"required,email"`
	Password string `json:"password" binding:"required,min=6"`
}

type LoginInput struct {
	Email    string `json:"email"    binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

// ─── Task ────────────────────────────────────────────────────────────────────

// Status values:  "todo" | "in_progress" | "done"
// Priority values: "low" | "medium" | "high"

type Task struct {
	ID          primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	UserID      primitive.ObjectID `bson:"user_id"       json:"user_id"`
	Title       string             `bson:"title"         json:"title"        binding:"required"`
	Description string             `bson:"description"   json:"description"`
	Status      string             `bson:"status"        json:"status"`   // todo | in_progress | done
	Priority    string             `bson:"priority"      json:"priority"` // low | medium | high
	DueDate     *time.Time         `bson:"due_date"      json:"due_date"`
	CreatedAt   time.Time          `bson:"created_at"    json:"created_at"`
	UpdatedAt   time.Time          `bson:"updated_at"    json:"updated_at"`
}

type TaskInput struct {
	Title       string     `json:"title"       binding:"required"`
	Description string     `json:"description"`
	Status      string     `json:"status"`
	Priority    string     `json:"priority"`
	DueDate     *time.Time `json:"due_date"`
}
