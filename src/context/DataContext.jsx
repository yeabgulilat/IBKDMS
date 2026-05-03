import { createContext, useContext, useState } from 'react'
import { mockResidents, mockCertificateRequests, mockUsers, mockVitalEvents, mockMarriages, mockDivorces } from '../data/mockData'

const DataContext = createContext(null)
export const useData = () => useContext(DataContext)

export function DataProvider({ children }) {
  const [residents, setResidents] = useState(mockResidents)
  const [requests, setRequests] = useState(mockCertificateRequests)
  const [users, setUsers] = useState(mockUsers)
  const [vitalEvents, setVitalEvents] = useState(mockVitalEvents)
  const [marriages, setMarriages] = useState(mockMarriages)
  const [divorces, setDivorces] = useState(mockDivorces)

  // ── Residents ──────────────────────────────────────────────────────────────
  const addResident = (data) => {
    const newR = { ...data, id: Date.now(), registeredAt: new Date().toISOString().split('T')[0] }
    setResidents(prev => [newR, ...prev])
    return newR
  }
  const updateResident = (id, data) => setResidents(prev => prev.map(r => r.id === id ? { ...r, ...data } : r))
  const deleteResident = (id) => setResidents(prev => prev.filter(r => r.id !== id))

  // ── Certificate requests ────────────────────────────────────────────────────
  const addRequest = (data) => {
    const newReq = { ...data, id: Date.now(), status: 'pending', submittedAt: new Date().toISOString().split('T')[0] }
    setRequests(prev => [newReq, ...prev])
    return newReq
  }
  const updateRequestStatus = (id, status, note = '') => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status, reviewNote: note, reviewedAt: new Date().toISOString().split('T')[0] } : r))
  }

  // ── Users ──────────────────────────────────────────────────────────────────
  const addUser = (data) => {
    const newU = { ...data, id: Date.now(), createdAt: new Date().toISOString().split('T')[0], status: 'active' }
    setUsers(prev => [newU, ...prev])
  }
  const deleteUser = (id) => setUsers(prev => prev.filter(u => u.id !== id))
  const toggleUserStatus = (id) => setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u))

  // ── Vital events ───────────────────────────────────────────────────────────
  const addVitalEvent = (data) => {
    const newE = { ...data, id: Date.now(), recordedAt: new Date().toISOString().split('T')[0] }
    setVitalEvents(prev => [newE, ...prev])
  }

  // ── Marriages ──────────────────────────────────────────────────────────────
  const addMarriage = (data) => {
    const newM = { ...data, id: Date.now(), status: 'pending', registeredAt: new Date().toISOString().split('T')[0] }
    setMarriages(prev => [newM, ...prev])
    return newM
  }
  const updateMarriageStatus = (id, status, note = '') => {
    setMarriages(prev => prev.map(m => m.id === id ? { ...m, status, note, reviewedAt: new Date().toISOString().split('T')[0] } : m))
  }

  // ── Divorces ───────────────────────────────────────────────────────────────
  const addDivorce = (data) => {
    const newD = { ...data, id: Date.now(), status: 'pending', registeredAt: new Date().toISOString().split('T')[0] }
    setDivorces(prev => [newD, ...prev])
    return newD
  }
  const updateDivorceStatus = (id, status, note = '') => {
    setDivorces(prev => prev.map(d => d.id === id ? { ...d, status, note, reviewedAt: new Date().toISOString().split('T')[0] } : d))
  }

  return (
    <DataContext.Provider value={{
      residents, addResident, updateResident, deleteResident,
      requests, addRequest, updateRequestStatus,
      users, addUser, deleteUser, toggleUserStatus,
      vitalEvents, addVitalEvent,
      marriages, addMarriage, updateMarriageStatus,
      divorces, addDivorce, updateDivorceStatus,
    }}>
      {children}
    </DataContext.Provider>
  )
}
