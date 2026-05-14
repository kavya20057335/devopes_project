pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Install') {
      steps {
        sh 'echo "Skipping npm install"'
      }
    }
    stage('Test') {
      steps {
        sh 'echo "Skipping npm tests"'
      }
    }
    stage('Build Docker Image') {
      steps {
        sh 'docker build -t ai-resume-analyzer .'
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'README.md', fingerprint: true
    }
  }
}
