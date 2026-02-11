const AWS = require('aws-sdk');
const fs = require('fs');
require('dotenv').config();

// Configure AWS with IAM user credentials
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'eu-west-2'
});

const s3 = new AWS.S3();
const bucketName = process.env.S3_BUCKET_NAME || 'your-security-camera-bucket';

// S3 Helper Functions
const S3Helper = {
  // Upload a file to S3
  uploadFile: (filePath, key) => {
    const fileContent = fs.readFileSync(filePath);
    
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: fileContent,
      ContentType: 'application/octet-stream'
    };

    return new Promise((resolve, reject) => {
      s3.upload(params, (err, data) => {
        if (err) {
          reject(`Upload error: ${err}`);
        } else {
          resolve({ success: true, location: data.Location });
        }
      });
    });
  },

  // Download a file from S3
  downloadFile: (key, outputPath) => {
    const params = {
      Bucket: bucketName,
      Key: key
    };

    return new Promise((resolve, reject) => {
      s3.getObject(params, (err, data) => {
        if (err) {
          reject(`Download error: ${err}`);
        } else {
          fs.writeFileSync(outputPath, data.Body);
          resolve({ success: true, path: outputPath });
        }
      });
    });
  },

  // List all files in bucket
  listFiles: () => {
    const params = {
      Bucket: bucketName,
      MaxKeys: 100
    };

    return new Promise((resolve, reject) => {
      s3.listObjectsV2(params, (err, data) => {
        if (err) {
          reject(`List error: ${err}`);
        } else {
          const files = (data.Contents || []).map(item => ({
            key: item.Key,
            size: item.Size,
            lastModified: item.LastModified
          }));
          resolve(files);
        }
      });
    });
  },

  // Delete a file from S3
  deleteFile: (key) => {
    const params = {
      Bucket: bucketName,
      Key: key
    };

    return new Promise((resolve, reject) => {
      s3.deleteObject(params, (err, data) => {
        if (err) {
          reject(`Delete error: ${err}`);
        } else {
          resolve({ success: true, deleted: key });
        }
      });
    });
  },

  // Upload video/recording
  uploadRecording: (filePath, cameraName) => {
    const timestamp = new Date().toISOString();
    const fileName = `${cameraName}_${timestamp}.mp4`;
    const key = `recordings/${fileName}`;
    
    return S3Helper.uploadFile(filePath, key);
  }
};

module.exports = S3Helper;
