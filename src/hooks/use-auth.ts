"use client";

import { useState, useEffect } from 'react';

export function useAuth () {
  const [isLoggedIn, setIsLoggedIn] = useState( false );
  const [currentUser, setCurrentUser] = useState( '' );
  const [isLoading, setIsLoading] = useState( true );

  useEffect( () => {
    // Only run on client side
    const loggedIn = localStorage.getItem( "isLoggedIn" ) === "true";
    const user = localStorage.getItem( "currentUser" ) || '';

    setIsLoggedIn( loggedIn );
    setCurrentUser( user );
    setIsLoading( false );
  }, [] );

  const login = ( email: string ) => {
    localStorage.setItem( "currentUser", email );
    localStorage.setItem( "isLoggedIn", "true" );
    setIsLoggedIn( true );
    setCurrentUser( email );
  };

  const logout = () => {
    localStorage.removeItem( "currentUser" );
    localStorage.removeItem( "isLoggedIn" );
    localStorage.removeItem( "userDisplayName" );
    setIsLoggedIn( false );
    setCurrentUser( '' );
  };

  return {
    isLoggedIn,
    currentUser,
    isLoading,
    login,
    logout
  };
}