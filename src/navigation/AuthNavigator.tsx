import React, { useState } from 'react';
import { LoginScreen } from '../screens/LoginScreen';
import { SignUpScreen } from '../screens/SignUpScreen';

export const AuthNavigator: React.FC = () => {
  const [showLogin, setShowLogin] = useState(true);

  if (showLogin) {
    return <LoginScreen onNavigateToSignUp={() => setShowLogin(false)} />;
  }

  return <SignUpScreen onNavigateToLogin={() => setShowLogin(true)} />;
};
