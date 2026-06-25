import React from 'react'
export const NavContext = React.createContext({ hideNav: false, setHideNav: () => {} })
// Home signals App when data is ready so the splash can close
export const AppReadyContext = React.createContext({ onReady: () => {} })
