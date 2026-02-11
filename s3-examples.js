const S3Helper = require('./s3-helper');

// Example 1: List all files in the bucket
async function listAllRecordings() {
  try {
    console.log('Fetching list of files...');
    const files = await S3Helper.listFiles();
    console.log('Files in bucket:');
    files.forEach(file => {
      console.log(`  - ${file.key} (${file.size} bytes)`);
    });
  } catch (err) {
    console.error('Error:', err);
  }
}

// Example 2: Upload a recording
async function uploadRecording() {
  try {
    console.log('Uploading recording...');
    const result = await S3Helper.uploadRecording('./sample-video.mp4', 'front-door');
    console.log('Upload successful:', result);
  } catch (err) {
    console.error('Error:', err);
  }
}

// Example 3: Download a file
async function downloadRecording() {
  try {
    console.log('Downloading recording...');
    const result = await S3Helper.downloadFile('recordings/front-door_2026-02-11T10:30:00.000Z.mp4', './downloaded-video.mp4');
    console.log('Download successful:', result);
  } catch (err) {
    console.error('Error:', err);
  }
}

// Example 4: Delete a file
async function deleteRecording() {
  try {
    console.log('Deleting recording...');
    const result = await S3Helper.deleteFile('recordings/front-door_2026-02-11T10:30:00.000Z.mp4');
    console.log('Delete successful:', result);
  } catch (err) {
    console.error('Error:', err);
  }
}

// Run examples
console.log('=== S3 Helper Examples ===\n');

// Uncomment the functions you want to test:
// listAllRecordings();
// uploadRecording();
// downloadRecording();
// deleteRecording();
