# Admin Roles Implementation

## Overview
Added role-based access control to the BuddyScore application with two roles: `administrator` and `player`.

## Changes Made

### 1. Type System Updates (`src/types/football.ts`)
- Added `role` property to `Player` interface
- Type: `'administrator' | 'player'`

### 2. Mock Data Updates (`src/data/mockData.ts`)
- Updated all players to include the `role` property
- John Doe (john.doe@email.com) set as administrator
- All other players set as regular players
- Ensures at least one administrator exists in the system

### 3. Authentication Hook (`src/hooks/use-auth.ts`)
- Enhanced to track user role
- Automatically determines role on login based on player data
- Returns `userRole` in addition to existing auth state
- Role is reset on logout

### 4. Admin Panel (`src/app/admin/page.tsx`)
**New page created for game administration**

Features:
- **Access Control**: Only accessible to users with administrator role
- **Upcoming Matches Display**: Shows next 3 upcoming matches requiring predictions
- **Player Management Dashboard**:
  - Lists all registered players
  - Shows role badges (Admin/Player)
  - Displays prediction status for upcoming matches
  - Shows completion percentage for upcoming predictions
  - Displays overall stats (accuracy, points, total predictions)
  - Visual indicators (✓/✗) for prediction completion

Components Used:
- Crown icon for admin designation
- CheckCircle/XCircle for prediction status
- Card components for clean layout
- Badge components for role display

### 5. Tournaments Page Updates (`src/app/tournaments/page.tsx`)
- Added "Administrate Game" card for administrators only
- Card features:
  - Yellow/amber color scheme to stand out
  - Crown icon indicating admin access
  - Description of admin capabilities
  - Direct button to admin panel
  - Only visible when `userRole === 'administrator'`

## User Experience

### For Administrators (e.g., john.doe@email.com)
1. Login with administrator credentials
2. See "Administrate Game" card on tournaments page
3. Click to access admin panel
4. View all players and their prediction status
5. Monitor who has/hasn't made predictions for upcoming matches

### For Regular Players
- Standard tournament view
- No admin card visible
- Cannot access `/admin` route (automatically redirected)

## Security Considerations

### Current Implementation
- Client-side role checking
- Redirects non-administrators from admin page
- Role determined from mock data

### Future Enhancements Needed
- Server-side role validation
- Protected API routes
- Database-backed user roles
- Role modification capabilities for existing administrators
- Audit logging for admin actions

## Routes

### New Routes
- `/admin` - Game administration panel (administrators only)

### Updated Routes
- `/tournaments` - Now shows admin card for administrators

## Component Structure

```
src/
├── app/
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   └── tournaments/
│       └── page.tsx          # Updated with admin card
├── hooks/
│   └── use-auth.ts           # Enhanced with role tracking
├── types/
│   └── football.ts           # Updated Player interface
└── data/
    └── mockData.ts           # Updated with roles
```

## Testing Checklist

- [x] Administrator can access admin panel
- [x] Regular players are redirected from admin panel
- [x] Admin card only visible to administrators
- [x] Prediction status calculated correctly
- [x] Role persists across page navigation
- [x] Role cleared on logout
- [ ] Multiple administrators can coexist (supported in data structure)
- [ ] Future: Administrator can grant admin role to players

## Future Features

### Planned Admin Capabilities
1. **Player Invitations**
   - Send email invites to new players
   - Generate invite links
   - Track pending invitations

2. **Role Management**
   - Grant/revoke administrator role
   - Ensure minimum one administrator rule
   - Role change notifications

3. **Game Settings**
   - Adjust scoring rules
   - Set prediction deadlines
   - Configure tournament parameters

4. **Player Management**
   - Remove inactive players
   - Reset player statistics
   - View detailed player history

5. **Notifications**
   - Send reminders for missing predictions
   - Announce upcoming matches
   - Notify of role changes

## Migration Notes

When moving from mock data to real database:
1. Add `role` column to users table (default: 'player')
2. Create admin role assignment table
3. Implement role modification API
4. Add middleware for route protection
5. Ensure at least one administrator constraint
