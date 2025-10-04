import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Toast from './Toast';
import { 
  showSuccessToast, 
  showErrorToast, 
  showInfoToast, 
  showCartToast, 
  showWarningToast, 
  showFavoritesToast, 
  showRatingToast 
} from '../utils/toastUtils';

export default function ToastDemo() {
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState({});

  const demoToasts = [
    {
      title: 'Success Toast',
      action: () => showSuccessToast(setToastConfig, setShowToast, "Success!", "Operation completed successfully"),
      color: '#4CAF50'
    },
    {
      title: 'Error Toast',
      action: () => showErrorToast(setToastConfig, setShowToast, "Error", "Something went wrong"),
      color: '#F44336'
    },
    {
      title: 'Info Toast',
      action: () => showInfoToast(setToastConfig, setShowToast, "Info", "Here's some information for you"),
      color: '#2196F3'
    },
    {
      title: 'Cart Toast',
      action: () => showCartToast(setToastConfig, setShowToast, "Added to Cart!", "Item has been added to your cart"),
      color: '#4CAF50'
    },
    {
      title: 'Warning Toast',
      action: () => showWarningToast(setToastConfig, setShowToast, "Warning", "Please be careful with this action"),
      color: '#FF9800'
    },
    {
      title: 'Favorites Toast',
      action: () => showFavoritesToast(setToastConfig, setShowToast, "Added to Favorites!", "Item saved to your favorites"),
      color: '#F44336'
    },
    {
      title: 'Rating Toast',
      action: () => showRatingToast(setToastConfig, setShowToast, "Rating Submitted!", "Thank you for your feedback"),
      color: '#FFD700'
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Toast Demo</Text>
      <Text style={styles.subtitle}>Tap buttons to see different toast types with descriptive icons</Text>
      
      <ScrollView style={styles.scrollView}>
        {demoToasts.map((toast, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.button, { borderLeftColor: toast.color }]}
            onPress={toast.action}
          >
            <Text style={styles.buttonText}>{toast.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Toast
        visible={showToast}
        title={toastConfig.title}
        message={toastConfig.message}
        type={toastConfig.type}
        buttons={toastConfig.buttons}
        onClose={() => setShowToast(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0f14',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  scrollView: {
    flex: 1,
  },
  button: {
    backgroundColor: '#252A32',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
