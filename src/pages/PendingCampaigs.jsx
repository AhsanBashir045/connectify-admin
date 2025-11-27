import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { X } from 'lucide-react';

const PendingCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  useEffect(() => {
    fetchPendingCampaigns();
  }, []);

  const fetchPendingCampaigns = async () => {
    try {
      const response = await api.get('/admin/campaigns?status=pending');
      setCampaigns(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load pending campaigns');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (campaignId) => {
    try {
      await api.put(`/admin/campaigns/${campaignId}/status`, {
        status: 'active'
      });
      toast.success('Campaign approved successfully');
      fetchPendingCampaigns();
      if (selectedCampaign?._id === campaignId) setSelectedCampaign(null);
    } catch (error) {
      toast.error('Failed to approve campaign');
    }
  };

  const handleReject = async (campaignId) => {
    try {
      await api.put(`/admin/campaigns/${campaignId}/status`, {
        status: 'cancelled'
      });
      toast.success('Campaign rejected successfully');
      fetchPendingCampaigns();
      if (selectedCampaign?._id === campaignId) setSelectedCampaign(null);
    } catch (error) {
      toast.error('Failed to reject campaign');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Pending Campaigns</h1>
        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
          {campaigns.length} campaigns waiting approval
        </span>
      </div>

      {campaigns.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No pending campaigns</h3>
          <p className="text-gray-500">All campaigns have been reviewed and processed.</p>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {campaigns.map((campaign) => (
              <li key={campaign._id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {campaign.images && campaign.images.length > 0 && (
                        <div className="flex-shrink-0 h-16 w-16">
                          <img
                            className="h-16 w-16 rounded-lg object-cover"
                            src={campaign.images[0].url}
                            alt={campaign.title}
                          />
                        </div>
                      )}
                      <div className="ml-4">
                        <div className="text-lg font-medium text-gray-900">
                          {campaign.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          Budget: ${campaign.budgetMin} - ${campaign.budgetMax} • {campaign.category}
                        </div>
                        <div className="text-xs text-gray-400">
                          Created: {new Date(campaign.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedCampaign(campaign)}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => handleApprove(campaign._id)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(campaign._id)}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Campaign Details Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setSelectedCampaign(null)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    Campaign Details
                  </h3>
                  <button
                    onClick={() => setSelectedCampaign(null)}
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="mt-4 space-y-6">
                  {/* Basic Info */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-500">Title</h4>
                    <p className="mt-1 text-sm text-gray-900">{selectedCampaign.title}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500">Description</h4>
                    <p className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">{selectedCampaign.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Budget Range</h4>
                      <p className="mt-1 text-sm text-gray-900">${selectedCampaign.budgetMin} - ${selectedCampaign.budgetMax}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Category</h4>
                      <p className="mt-1 text-sm text-gray-900 capitalize">{selectedCampaign.category}</p>
                    </div>
                  </div>

                  {/* Target Audience */}
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-md font-medium text-gray-900 mb-3">Target Audience</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Age Range:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {selectedCampaign.target_audience?.age_range?.min || 'N/A'} - {selectedCampaign.target_audience?.age_range?.max || 'N/A'}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Gender:</span>
                        <span className="ml-2 text-sm text-gray-900 capitalize">
                          {selectedCampaign.target_audience?.gender || 'All'}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm font-medium text-gray-500">Location:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {selectedCampaign.target_audience?.location || 'Not specified'}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm font-medium text-gray-500">Interests:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {Array.isArray(selectedCampaign.target_audience?.interests)
                            ? selectedCampaign.target_audience.interests.join(', ')
                            : selectedCampaign.target_audience?.interests || 'None'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-md font-medium text-gray-900 mb-3">Requirements</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">Min Followers:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {selectedCampaign.requirements?.min_followers || 'N/A'}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">Min Engagement:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {selectedCampaign.requirements?.min_engagement || 'N/A'}%
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm font-medium text-gray-500">Content Types:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {Array.isArray(selectedCampaign.requirements?.content_type)
                            ? selectedCampaign.requirements.content_type.join(', ')
                            : selectedCampaign.requirements?.content_type || 'None'}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-sm font-medium text-gray-500">Deadline:</span>
                        <span className="ml-2 text-sm text-gray-900">
                          {selectedCampaign.requirements?.deadline
                            ? new Date(selectedCampaign.requirements.deadline).toLocaleDateString()
                            : 'No deadline'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Social Media */}
                  {selectedCampaign.social_media && selectedCampaign.social_media.length > 0 && (
                    <div className="border-t border-gray-200 pt-4">
                      <h4 className="text-md font-medium text-gray-900 mb-3">Social Media Platforms</h4>
                      <div className="space-y-2">
                        {selectedCampaign.social_media.map((platform, index) => (
                          <div key={index} className="flex items-center bg-gray-50 p-2 rounded">
                            <span className="font-medium text-gray-700 capitalize w-24">{platform.platform}:</span>
                            <span className="text-sm text-gray-600 ml-2">{platform.requirements}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={() => handleApprove(selectedCampaign._id)}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleReject(selectedCampaign._id)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCampaign(null)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingCampaigns;