package config

import "os"

type Config struct {
	ServerAddr  string
	DatabaseURL string
	FrontendURL string
	LogLevel    string
}

func Load() Config {
	return Config{
		ServerAddr:  getEnv("SERVER_ADDR", ":8001"),
		DatabaseURL: getEnv("DATABASE_URL", "postgres://sekai:sekai_dev_pass@db:5432/sekai_dev?sslmode=disable"),
		FrontendURL: getEnv("FRONTEND_URL", "http://localhost:8091"),
		LogLevel:    getEnv("LOG_LEVEL", "info"),
	}
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
