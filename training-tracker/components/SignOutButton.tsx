'use client'

import { useAuth } from './providers'
import { Button } from './ui/button'

export function SignOutButton() {
  const { signOut } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
      // Full page load, not router.replace: signed-in pages redirect to /login
      // when the user goes away, and that redirect would win.
      window.location.replace('/')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <Button
      type="button" // it sits inside the profile form; the default would submit it
      variant="outline"
      onClick={handleSignOut}
    >
      Sign Out
    </Button>
  )
}