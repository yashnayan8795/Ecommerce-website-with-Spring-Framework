pipeline {
    agent any

    environment {
        // Local maven repository to cache dependencies
        MAVEN_OPTS = "-Dmaven.repo.local=.m2/repository"
    }

    stages {
        stage('Checkout') {
            steps {
                // Checkout code from the configured source control (e.g., Git)
                checkout scm
            }
        }

        stage('Build and Test') {
            steps {
                script {
                    // Use OS-specific execution for the Maven wrapper
                    if (isUnix()) {
                        sh 'cd backend/product-service && chmod +x mvnw && ./mvnw clean package'
                    } else {
                        bat 'cd backend\\product-service && mvnw.cmd clean package'
                    }
                }
            }
            post {
                always {
                    // Archive JUnit test results
                    junit 'backend/product-service/target/surefire-reports/*.xml'
                }
            }
        }

        stage('Archive Artifact') {
            steps {
                // Archive the compiled Spring Boot jar file
                archiveArtifacts artifacts: 'backend/product-service/target/*.jar', fingerprint: true
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    // Build the docker image using the multi-stage Dockerfile
                    // Tag it with the Jenkins build number and 'latest'
                    if (isUnix()) {
                        sh 'cd backend/product-service && docker build -t ecom-springboot-app:${BUILD_NUMBER} -t ecom-springboot-app:latest .'
                    } else {
                        bat 'cd backend\\product-service && docker build -t ecom-springboot-app:%BUILD_NUMBER% -t ecom-springboot-app:latest .'
                    }
                }
            }
        }
    }

    post {
        success {
            echo '✅ Pipeline completed successfully!'
        }
        failure {
            echo '❌ Pipeline failed. Please check the build logs.'
        }
        always {
            // Clean up the workspace after the build is done to save disk space
            cleanWs()
        }
    }
}
