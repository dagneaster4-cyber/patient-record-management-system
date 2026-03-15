import React, { useState, useEffect } from 'react';
import { doctorAPI } from '../../services/api';

const Schedule = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showCreateSlot, setShowCreateSlot] = useState(false);
  const [availability, setAvailability] = useState([]);
  
  // Form state for creating availability slots
  const [newSlot, setNewSlot] = useState({
    date: new Date().toISOString().split('T')[0],
    start_time: '09:00',
    end_time: '10:00',
    slot_duration: 30, // minutes
    notes: '',
    is_available: true
  });

  useEffect(() => {
    fetchSchedule();
    fetchAvailability();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await doctorAPI.getSchedule();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailability = async () => {
    try {
      // This would be a new API endpoint to get doctor's availability
      // For now, we'll use mock data
      setAvailability([]);
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    try {
      // Generate time slots based on duration
      const slots = generateTimeSlots(newSlot);
      
      // Here you would call an API to save the availability slots
      // await doctorAPI.createAvailability(slots);
      
      // For now, just add to local state
      setAvailability([...availability, ...slots]);
      setShowCreateSlot(false);
      setNewSlot({
        date: new Date().toISOString().split('T')[0],
        start_time: '09:00',
        end_time: '10:00',
        slot_duration: 30,
        notes: '',
        is_available: true
      });
      
      alert('Availability slots created successfully!');
    } catch (error) {
      console.error('Error creating slots:', error);
      alert('Error creating availability slots');
    }
  };

  const generateTimeSlots = (slotData) => {
    const slots = [];
    const startTime = new Date(`${slotData.date}T${slotData.start_time}`);
    const endTime = new Date(`${slotData.date}T${slotData.end_time}`);
    const duration = slotData.slot_duration * 60 * 1000; // Convert to milliseconds
    
    let currentTime = new Date(startTime);
    let slotNumber = 1;
    
    while (currentTime < endTime) {
      const slotEndTime = new Date(currentTime.getTime() + duration);
      if (slotEndTime <= endTime) {
        slots.push({
          id: `slot_${Date.now()}_${slotNumber}`,
          date: slotData.date,
          start_time: currentTime.toTimeString().slice(0, 5),
          end_time: slotEndTime.toTimeString().slice(0, 5),
          notes: slotData.notes,
          is_available: slotData.is_available,
          is_booked: false
        });
      }
      currentTime = new Date(slotEndTime);
      slotNumber++;
    }
    
    return slots;
  };

  const toggleSlotAvailability = (slotId) => {
    setAvailability(availability.map(slot => 
      slot.id === slotId 
        ? { ...slot, is_available: !slot.is_available }
        : slot
    ));
  };

  const deleteSlot = (slotId) => {
    if (window.confirm('Are you sure you want to delete this time slot?')) {
      setAvailability(availability.filter(slot => slot.id !== slotId));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (!selectedDate) return true;
    return appointment.appointment_date === selectedDate;
  });

  const filteredAvailability = availability.filter(slot => {
    if (!selectedDate) return true;
    return slot.date === selectedDate;
  });

  const groupedAppointments = filteredAppointments.reduce((groups, appointment) => {
    const date = appointment.appointment_date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(appointment);
    return groups;
  }, {});

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center">Loading schedule...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Schedule</h2>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowCreateSlot(!showCreateSlot)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              {showCreateSlot ? 'Cancel' : 'Create Availability'}
            </button>
            <label htmlFor="date-filter" className="text-sm font-medium text-gray-700">
              Filter by date:
            </label>
            <input
              type="date"
              id="date-filter"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              onClick={() => setSelectedDate('')}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Show All
            </button>
          </div>
        </div>

        {/* Create Availability Form */}
        {showCreateSlot && (
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Create Availability Slots</h3>
            <form onSubmit={handleCreateSlot} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({...newSlot, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input
                  type="time"
                  value={newSlot.start_time}
                  onChange={(e) => setNewSlot({...newSlot, start_time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input
                  type="time"
                  value={newSlot.end_time}
                  onChange={(e) => setNewSlot({...newSlot, end_time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slot Duration (minutes)</label>
                <select
                  value={newSlot.slot_duration}
                  onChange={(e) => setNewSlot({...newSlot, slot_duration: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>1 hour</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                <input
                  type="text"
                  value={newSlot.notes}
                  onChange={(e) => setNewSlot({...newSlot, notes: e.target.value})}
                  placeholder="e.g., General consultation, Follow-up appointments"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md text-sm font-medium"
                >
                  Create Time Slots
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Availability Slots */}
      {filteredAvailability.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">My Availability Slots</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAvailability.map((slot) => (
              <div key={slot.id} className={`border rounded-lg p-4 ${slot.is_available ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      {slot.start_time} - {slot.end_time}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(slot.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${slot.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {slot.is_available ? 'Available' : 'Blocked'}
                  </span>
                </div>
                
                {slot.notes && (
                  <p className="text-sm text-gray-600 mb-3">{slot.notes}</p>
                )}
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => toggleSlotAvailability(slot.id)}
                    className={`text-xs px-3 py-1 rounded ${slot.is_available ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                  >
                    {slot.is_available ? 'Block' : 'Unblock'}
                  </button>
                  <button
                    onClick={() => deleteSlot(slot.id)}
                    className="text-xs px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Existing Appointments */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Booked Appointments</h3>
        {Object.keys(groupedAppointments).length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No appointments found for the selected date.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedAppointments)
              .sort(([a], [b]) => new Date(a) - new Date(b))
              .map(([date, dayAppointments]) => (
                <div key={date} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
                    <h4 className="text-lg font-medium text-gray-900">
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </h4>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {dayAppointments
                      .sort((a, b) => a.appointment_time.localeCompare(b.appointment_time))
                      .map((appointment) => (
                        <div key={appointment.id} className="p-6 hover:bg-gray-50">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0">
                                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 font-medium text-sm">
                                      {appointment.patient?.name?.charAt(0)}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-6">
                                    <div>
                                      <p className="text-sm font-medium text-gray-900">
                                        {appointment.patient?.name}
                                      </p>
                                      <p className="text-sm text-gray-500">
                                        {appointment.patient?.email}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium text-gray-900">
                                        {new Date(`2000-01-01T${appointment.appointment_time}`).toLocaleTimeString([], {
                                          hour: '2-digit',
                                          minute: '2-digit'
                                        })}
                                      </p>
                                      <p className="text-sm text-gray-500">
                                        {appointment.reason || 'General consultation'}
                                      </p>
                                    </div>
                                    {appointment.notes && (
                                      <div>
                                        <p className="text-sm text-gray-500">
                                          Notes: {appointment.notes}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(appointment.status)}`}>
                                {appointment.status}
                              </span>
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => window.location.href = `/doctor/patient/${appointment.patient?.id}/history`}
                                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                                >
                                  View History
                                </button>
                                <button
                                  onClick={() => window.location.href = `/doctor/records/create?patient=${appointment.patient?.id}&appointment=${appointment.id}`}
                                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                                >
                                  Add Record
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;