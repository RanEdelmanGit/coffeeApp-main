// Utility functions for showing styled toasts throughout the app
// This provides a consistent way to show toasts that match the app's design

export const showSuccessToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'success',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

export const showErrorToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'error',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

export const showInfoToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'info',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

// Cart-specific toast with shopping bag icon
export const showCartToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'cart',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

// Warning toast with warning icon
export const showWarningToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'warning',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

// Favorites toast with heart icon
export const showFavoritesToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'heart',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

// Rating toast with star icon
export const showRatingToast = (setToastConfig, setShowToast, title, message, buttons = []) => {
  setToastConfig({
    title,
    message,
    type: 'star',
    buttons: buttons.length > 0 ? buttons : [
      {
        text: 'OK',
        onPress: () => setShowToast(false)
      }
    ]
  });
  setShowToast(true);
};

// Example usage in a component:
/*
import { showCartToast, showFavoritesToast, showWarningToast } from '../utils/toastUtils';

// In your component:
const [showToast, setShowToast] = useState(false);
const [toastConfig, setToastConfig] = useState({});

// To show a cart toast with shopping bag icon:
showCartToast(setToastConfig, setShowToast, "Added to Cart!", "Item has been added to your cart");

// To show a favorites toast with heart icon:
showFavoritesToast(setToastConfig, setShowToast, "Added to Favorites!", "Item has been saved to your favorites");

// To show a warning toast with warning icon:
showWarningToast(
  setToastConfig, 
  setShowToast, 
  "Selection Required", 
  "Please select an option before continuing",
  [
    {
      text: "OK",
      onPress: () => setShowToast(false)
    }
  ]
);
*/
