package main

import (
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
)

type ApiResponse struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}

type HealthResponse struct {
	Status    string `json:"status"`
	Timestamp string `json:"timestamp"`
}

func main() {
	r := gin.Default()

	// Root endpoint
	r.GET("/api", func(c *gin.Context) {
		c.JSON(http.StatusOK, ApiResponse{
			Success: true,
			Data: map[string]string{
				"message": "Hello from Go API!",
			},
		})
	})

	// Health check
	r.GET("/api/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, ApiResponse{
			Success: true,
			Data: HealthResponse{
				Status:    "ok",
				Timestamp: time.Now().UTC().Format(time.RFC3339),
			},
		})
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "3001"
	}

	r.Run(":" + port)
}
