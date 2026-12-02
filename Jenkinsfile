pipeline {
    agent any

    environment {
        IMAGE = 'webapp:latest'
        NAME  = 'webapp'
    }

    // triggers {
    //     pollSCM('H/2 * * * *')
    // }

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f $NAME || true'
                sh 'docker run -d --name $NAME --restart unless-stopped -p 127.0.0.1:8081:80 $IMAGE'
            }
        }
    }
}