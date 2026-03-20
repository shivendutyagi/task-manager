package handlers

import (
	"context"
	"net/http"
	"time"

	"taskmanager/config"
	"taskmanager/models"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo/options"
)

func userOID(c *gin.Context) (primitive.ObjectID, bool) {
	raw, _ := c.Get("userID")
	oid, err := primitive.ObjectIDFromHex(raw.(string))
	return oid, err == nil
}

// GET /tasks
func GetTasks(c *gin.Context) {
	uid, ok := userOID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "bad user id"})
		return
	}

	col := config.GetCollection("tasks")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	filter := bson.M{"user_id": uid}

	// Optional filters via query params
	if s := c.Query("status"); s != "" {
		filter["status"] = s
	}
	if p := c.Query("priority"); p != "" {
		filter["priority"] = p
	}

	opts := options.Find().SetSort(bson.D{{Key: "created_at", Value: -1}})
	cursor, err := col.Find(ctx, filter, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	var tasks []models.Task
	if err := cursor.All(ctx, &tasks); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if tasks == nil {
		tasks = []models.Task{}
	}

	c.JSON(http.StatusOK, tasks)
}

// POST /tasks
func CreateTask(c *gin.Context) {
	uid, ok := userOID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "bad user id"})
		return
	}

	var inp models.TaskInput
	if err := c.ShouldBindJSON(&inp); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Defaults
	if inp.Status == "" {
		inp.Status = "todo"
	}
	if inp.Priority == "" {
		inp.Priority = "medium"
	}

	task := models.Task{
		ID:          primitive.NewObjectID(),
		UserID:      uid,
		Title:       inp.Title,
		Description: inp.Description,
		Status:      inp.Status,
		Priority:    inp.Priority,
		DueDate:     inp.DueDate,
		CreatedAt:   time.Now(),
		UpdatedAt:   time.Now(),
	}

	col := config.GetCollection("tasks")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if _, err := col.InsertOne(ctx, task); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, task)
}

// PUT /tasks/:id
func UpdateTask(c *gin.Context) {
	uid, ok := userOID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "bad user id"})
		return
	}

	tid, err := primitive.ObjectIDFromHex(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid task id"})
		return
	}

	var inp models.TaskInput
	if err := c.ShouldBindJSON(&inp); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	col := config.GetCollection("tasks")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	update := bson.M{"$set": bson.M{
		"title":       inp.Title,
		"description": inp.Description,
		"status":      inp.Status,
		"priority":    inp.Priority,
		"due_date":    inp.DueDate,
		"updated_at":  time.Now(),
	}}

	res, err := col.UpdateOne(ctx, bson.M{"_id": tid, "user_id": uid}, update)
	if err != nil || res.MatchedCount == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "task not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "updated"})
}

// DELETE /tasks/:id
func DeleteTask(c *gin.Context) {
	uid, ok := userOID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "bad user id"})
		return
	}

	tid, err := primitive.ObjectIDFromHex(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid task id"})
		return
	}

	col := config.GetCollection("tasks")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	res, err := col.DeleteOne(ctx, bson.M{"_id": tid, "user_id": uid})
	if err != nil || res.DeletedCount == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "task not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "deleted"})
}
