package routes

import (
	"taskmanager/handlers"
	"taskmanager/middleware"

	"github.com/gin-gonic/gin"
)

func AuthRoutes(r *gin.Engine) {
	auth := r.Group("/api/auth")
	{
		auth.POST("/register", handlers.Register)
		auth.POST("/login", handlers.Login)
	}
}

func TaskRoutes(r *gin.Engine) {
	tasks := r.Group("/api/tasks")
	tasks.Use(middleware.AuthRequired())
	{
		tasks.GET("", handlers.GetTasks)
		tasks.POST("", handlers.CreateTask)
		tasks.PUT("/:id", handlers.UpdateTask)
		tasks.DELETE("/:id", handlers.DeleteTask)
	}
}
