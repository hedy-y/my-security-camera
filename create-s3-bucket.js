const AWS = require('aws-sdk');

// Create S3 service object
const s3 = new AWS.S3({
  region: 'eu-west-2' // London, UK
});

const bucketName = 'your-security-camera-bucket';

const params = {
  Bucket: bucketName
};

s3.createBucket(params, (err, data) => {
  if (err) {
    console.log('Error creating bucket:', err);
  } else {
    console.log('Bucket created successfully:');
    console.log('Bucket Name:', data.Location);
  }
});
