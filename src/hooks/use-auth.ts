"use client";

import { useState, useEffect } from 'react';
import { mockPlayers } from '@/data/mockData';

export function useAuth () {
  const [isLoggedIn, setIsLoggedIn] = useState( false );
  const [currentUser, setCurrentUser] = useState( '' );
  const [userRole, setUserRole] = useState<'administrator' | 'player'>( 'player' );
  const [isLoading, setIsLoading] = useState( true );

  useEffect( () => {
    // Only run on client side
    const loggedIn = localStorage.getItem( "isLoggedIn" ) === "true";
    const user = localStorage.getItem( "currentUser" ) || '';

    if ( loggedIn && user ) {
      const player = mockPlayers.find( p => p.email === user );
      setUserRole( player?.role || 'player' );
    }

    setIsLoggedIn( loggedIn );
    setCurrentUser( user );
    setIsLoading( false );
  }, [] );

  const login = ( email: string ) => {
    localStorage.setItem( "currentUser", email );
    localStorage.setItem( "isLoggedIn", "true" );
    const player = mockPlayers.find( p => p.email === email );
    setUserRole( player?.role || 'player' );
    setIsLoggedIn( true );
    setCurrentUser( email );
  };

  const logout = () => {
    localStorage.removeItem( "currentUser" );
    localStorage.removeItem( "isLoggedIn" );
    localStorage.removeItem( "userDisplayName" );
    setIsLoggedIn( false );
    setCurrentUser( '' );
    setUserRole( 'player' );
  };

  return {
    isLoggedIn,
    currentUser,
    userRole,
    isLoading,
    login,
    logout
  };
}