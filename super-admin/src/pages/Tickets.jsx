import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ticketsData, ticketCategories, ticketPriorities, ticketStatuses } from '../data/ticketsData';
import { Search, Plus, X, Save, Shield, MessageSquare, AlertCircle } from 'lucide-react';

const Tickets = () => {
  const { user, hasAccess } = useAuth();
  const [tickets, setTickets] = useState(ticketsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingTicket, setViewingTicket] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Technical',
    priority: 'Medium',
    section: 'General'
  });

  const handleOpenModal = (ticket = null) => {
    if (ticket) {
      setViewingTicket(ticket);
    } else {
      setViewingTicket(null);
      setFormData({
        title: '',
        description: '',
        category: 'Technical',
        priority: 'Medium',
        section: 'General'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setViewingTicket(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTicket = {
      ...formData,
      id: Math.max(...tickets.map(t => t.id)) + 1,
      ticketNumber: `TKT-2025-${String(tickets.length + 1).padStart(3, '0')}`,
      status: 'Open',
      submittedBy: user.name,
      submittedByRole: user.role,
      assignedTo: 'Support Team',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setTickets([newTicket, ...tickets]);
    handleCloseModal();
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === 'All' || ticket.category === filterCategory;
    const matchesPriority = filterPriority === 'All' || ticket.priority === filterPriority;
    const matchesStatus = filterStatus === 'All' || ticket.status === filterStatus;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  if (!hasAccess('tickets')) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center card-modern p-8">
          <Shield className="w-16 h-16 text-violet-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent mb-2">Access Denied</h2>
          <p className="text-gray-700">You don't have permission to access Support Tickets.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent">Support Tickets</h1>
          <p className="text-gray-600 mt-1">Track and manage support requests</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Ticket</span>
        </button>
      </div>

      <div className="card-modern">
        <div className="p-6 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm w-full"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Categories</option>
              {ticketCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Priorities</option>
              {ticketPriorities.map(priority => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 bg-violet-50/50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm"
            >
              <option value="All">All Statuses</option>
              {ticketStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-violet-50 to-indigo-50 border-b border-slate-200">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Ticket</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Submitted By</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Updated</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-violet-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-violet-700">{ticket.ticketNumber}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900 max-w-xs truncate">{ticket.title}</div>
                    <div className="text-xs text-gray-500 mt-1">{ticket.section}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800">
                      {ticket.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${ticket.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                        ticket.priority === 'High' ? 'bg-orange-100 text-orange-800' :
                          ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                      }`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${ticket.status === 'Resolved' || ticket.status === 'Closed' ? 'bg-emerald-100 text-emerald-800' :
                        ticket.status === 'In Progress' ? 'bg-violet-100 text-violet-800' :
                          'bg-blue-100 text-blue-800'
                      }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{ticket.submittedBy}</div>
                    <div className="text-xs text-gray-500">{ticket.submittedByRole}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ticket.updatedAt}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleOpenModal(ticket)}
                      className="p-2 text-violet-600 hover:bg-violet-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTickets.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No tickets found</p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card-modern max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
              <h3 className="text-xl font-bold bg-gradient-to-r from-violet-700 to-purple-600 bg-clip-text text-transparent">
                {viewingTicket ? `Ticket ${viewingTicket.ticketNumber}` : 'Create New Ticket'}
              </h3>
              <button onClick={handleCloseModal} className="p-2 hover:bg-violet-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-violet-600" />
              </button>
            </div>

            {viewingTicket ? (
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{viewingTicket.title}</h4>
                  <p className="text-sm text-gray-600 mt-2">{viewingTicket.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 p-4 bg-violet-50 rounded-xl">
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Category</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.category}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Priority</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.priority}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Status</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.status}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Section</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.section}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Submitted By</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.submittedBy}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Assigned To</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.assignedTo}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Created</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Last Updated</p>
                    <p className="text-sm font-bold text-gray-900">{viewingTicket.updatedAt}</p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input-modern"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="input-modern min-h-[120px]"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="input-modern"
                        required
                      >
                        {ticketCategories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Priority</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        className="input-modern"
                        required
                      >
                        {ticketPriorities.map(priority => (
                          <option key={priority} value={priority}>{priority}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Section</label>
                      <select
                        value={formData.section}
                        onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                        className="input-modern"
                        required
                      >
                        <option value="General">General</option>
                        <option value="Patients">Patients</option>
                        <option value="Hospitals">Hospitals</option>
                        <option value="Doctors">Doctors</option>
                        <option value="Pharmacy">Pharmacy</option>
                        <option value="Laboratories">Laboratories</option>
                        <option value="System">System</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-6 py-2.5 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save className="w-5 h-5" />
                    <span>Submit Ticket</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tickets;
