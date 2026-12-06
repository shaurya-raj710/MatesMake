import { useEffect, useState } from 'react'
import { initialInvitations, initialTeams } from '../data/teamsData'
import { TeamsContext } from './useTeams'
import { useSettings } from './useSettings'

const TEAMS_STORAGE_KEY = 'matesmake_teams_v1'
const INVITES_STORAGE_KEY = 'matesmake_team_invites_v1'

function loadStoredArray(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export function TeamsProvider({ children }) {
  const { settings } = useSettings()
  const [teams, setTeams] = useState(() =>
    loadStoredArray(TEAMS_STORAGE_KEY, initialTeams)
  )
  const [invitations, setInvitations] = useState(() =>
    loadStoredArray(INVITES_STORAGE_KEY, initialInvitations)
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(TEAMS_STORAGE_KEY, JSON.stringify(teams))
    } catch {
      // Ignore storage quota errors
    }
  }, [teams])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        INVITES_STORAGE_KEY,
        JSON.stringify(invitations)
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [invitations])

  function createTeam(formData) {
    const now = Date.now()
    const slugBase = formData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    const currentMember = {
      id: 'rahul',
      name: settings.account.fullName || 'Rahul Sharma',
      role: 'Team Creator',
      avatarId: settings.identity.selectedAvatarId || 'avatar-1',
      skills: formData.skills,
      isCurrentUser: true,
    }

    const openSlotCount = Math.max(0, formData.maxSize - 1)
    const openPositions =
      openSlotCount > 0
        ? Array.from({ length: Math.min(openSlotCount, 3) }, (_, index) =>
            index === 0 ? 'Frontend / UI Collaborator' : `Builder Slot #${index + 1}`
          )
        : []

    const newTeam = {
      id: `${slugBase || 'team'}-${String(now).slice(-4)}`,
      name: formData.name,
      projectName: formData.projectName,
      description: formData.description,
      category: formData.category,
      status: openSlotCount > 0 ? 'Recruiting' : 'Active',
      userRole: 'Team Creator',
      openPositions,
      progress: 10,
      createdAt: 'Dec 07, 2026',
      lastActivity: 'Just now',
      collaborationType: formData.collaborationType,
      visibility: formData.visibility,
      maxSize: formData.maxSize,
      members: [currentMember],
      milestones: {
        completed: ['Team created on MatesMake'],
        current: ['Define initial project scope'],
        upcoming: ['Onboard first teammates', 'First sprint build'],
      },
      activity: [
        {
          id: `act-${now}`,
          text: `${currentMember.name} created the team (${formData.projectName}).`,
          time: 'Just now',
        },
      ],
    }

    setTeams((prev) => [newTeam, ...prev])
    return newTeam
  }

  function acceptInvitation(invitationId) {
    const invite = invitations.find((item) => item.id === invitationId)
    if (!invite) return null

    const currentMember = {
      id: 'rahul',
      name: settings.account.fullName || 'Rahul Sharma',
      role: invite.invitedRole,
      avatarId: settings.identity.selectedAvatarId || 'avatar-1',
      skills: ['React', 'JavaScript', 'Python'],
      isCurrentUser: true,
    }

    setTeams((prev) => {
      const existingIndex = prev.findIndex((t) => t.id === invite.teamId)
      if (existingIndex !== -1) {
        return prev.map((team, idx) =>
          idx === existingIndex
            ? {
                ...team,
                members: team.members.some((m) => m.isCurrentUser)
                  ? team.members
                  : [currentMember, ...team.members],
                lastActivity: 'Just now',
              }
            : team
        )
      }

      const joinedTeam = {
        id: invite.teamId,
        name: invite.teamName,
        projectName: invite.projectName,
        description: invite.description,
        category: invite.category,
        status: 'Active',
        userRole: invite.invitedRole,
        openPositions: invite.openPositions,
        progress: invite.progress,
        createdAt: 'Nov 20, 2026',
        lastActivity: 'Just now',
        collaborationType: invite.collaborationType,
        visibility: 'Public to Campus',
        maxSize: invite.existingMembers.length + invite.openPositions.length + 1,
        members: [currentMember, ...invite.existingMembers],
        milestones: {
          completed: ['Initial idea kickoff', 'Core repo setup'],
          current: ['Collaborate with newly joined teammates'],
          upcoming: ['Mid-semester prototype review'],
        },
        activity: [
          {
            id: `join-${Date.now()}`,
            text: `${currentMember.name} accepted the invitation and joined the team.`,
            time: 'Just now',
          },
          {
            id: `inv-${Date.now() - 1}`,
            text: `${invite.invitedBy} invited ${currentMember.name} as ${invite.invitedRole}.`,
            time: invite.invitedAt,
          },
        ],
      }

      return [joinedTeam, ...prev]
    })

    setInvitations((prev) => prev.filter((item) => item.id !== invitationId))
    return invite
  }

  function declineInvitation(invitationId) {
    const invite = invitations.find((item) => item.id === invitationId)
    setInvitations((prev) => prev.filter((item) => item.id !== invitationId))
    return invite
  }

  return (
    <TeamsContext.Provider
      value={{
        teams,
        invitations,
        createTeam,
        acceptInvitation,
        declineInvitation,
      }}
    >
      {children}
    </TeamsContext.Provider>
  )
}
