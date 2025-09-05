import axios from 'axios';

export const fetchCampaigns = async () => {
  const response = await axios.get('/api/campaigns');
  return response.data.items;
};

export const fetchLeads = async () => {
  const response = await axios.get('/api/leads');
  return response.data.items;
};
