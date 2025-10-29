
import { MODEL_URL } from '../constants';

let model: any = null;

// Helper function to wait for the Teachable Machine image library to be available
const waitForTmImage = (): Promise<any> => {
  return new Promise((resolve) => {
    if (window.tmImage) {
      resolve(window.tmImage);
    } else {
      const interval = setInterval(() => {
        if (window.tmImage) {
          clearInterval(interval);
          resolve(window.tmImage);
        }
      }, 100); // Check every 100ms
    }
  });
};

export const loadModel = async () => {
  if (model) {
    return model;
  }
  const modelURL = MODEL_URL + 'model.json';
  const metadataURL = MODEL_URL + 'metadata.json';
  try {
    // Wait for tmImage to be available before attempting to use it
    const tmImageInstance = await waitForTmImage();
    
    // Add an explicit check if the load method exists and is a function
    if (!tmImageInstance || typeof tmImageInstance.load !== 'function') {
      throw new Error('Teachable Machine image library (tmImage.load) is not available or not a function.');
    }

    // Reverted to the standard tmImage.load signature (modelURL, metadataURL)
    // This addresses the "Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented" error.
    model = await tmImageInstance.load(modelURL, metadataURL);
    return model;
  } catch (error) {
    console.error('Failed to load the model:', error);
    throw new Error('Could not load classification model.');
  }
};
