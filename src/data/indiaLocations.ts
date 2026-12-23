// Comprehensive dataset of all 28 States and 8 Union Territories of India
// along with verified districts and sports hubs for One8Sports.

export interface StateLocation {
  name: string;
  type: 'State' | 'Union Territory';
  districts: string[];
}

export const ALL_INDIAN_STATES_AND_UTS: StateLocation[] = [
  // 28 States
  {
    name: 'Andhra Pradesh',
    type: 'State',
    districts: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Kurnool', 'Nellore', 'Kakinada', 'Rajahmundry', 'Anantapur', 'Kadapa', 'Eluru', 'Vizianagaram']
  },
  {
    name: 'Arunachal Pradesh',
    type: 'State',
    districts: ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Ziro', 'Tezu', 'Bomdila', 'Aalo']
  },
  {
    name: 'Assam',
    type: 'State',
    districts: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Nagaon', 'Tezpur', 'Tinsukia', 'Bongaigaon', 'Barpeta', 'Sivasagar']
  },
  {
    name: 'Bihar',
    type: 'State',
    districts: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar', 'Munger', 'Chhapra']
  },
  {
    name: 'Chhattisgarh',
    type: 'State',
    districts: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Rajnandgaon', 'Jagdalpur', 'Ambikapur', 'Dhamtari', 'Raigarh']
  },
  {
    name: 'Goa',
    type: 'State',
    districts: ['North Goa (Panaji)', 'South Goa (Margao)', 'Vasco da Gama', 'Mapusa', 'Ponda', 'Bicholim']
  },
  {
    name: 'Gujarat',
    type: 'State',
    districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Junagadh', 'Anand', 'Navsari', 'Morbi', 'Mehsana']
  },
  {
    name: 'Haryana',
    type: 'State',
    districts: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Bhiwani', 'Sirsa', 'Kurukshetra']
  },
  {
    name: 'Himachal Pradesh',
    type: 'State',
    districts: ['Shimla', 'Dharamshala', 'Mandi', 'Solan', 'Kullu', 'Manali', 'Hamirpur', 'Una', 'Bilaspur', 'Chamba', 'Kangra']
  },
  {
    name: 'Jharkhand',
    type: 'State',
    districts: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Giridih', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Ramgarh', 'Dumka', 'Chaibasa', 'Palamu', 'Koderma']
  },
  {
    name: 'Karnataka',
    type: 'State',
    districts: ['Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Davanagere', 'Ballari', 'Vijayapura', 'Shivamogga', 'Tumakuru', 'Udupi']
  },
  {
    name: 'Kerala',
    type: 'State',
    districts: ['Kochi (Ernakulam)', 'Thiruvananthapuram', 'Kozhikode', 'Malappuram', 'Thrissur', 'Kannur', 'Kollam', 'Alappuzha', 'Palakkad', 'Kottayam', 'Kasaragod', 'Wayanad', 'Idukki', 'Pathanamthitta']
  },
  {
    name: 'Madhya Pradesh',
    type: 'State',
    districts: ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Singrauli', 'Chhindwara']
  },
  {
    name: 'Maharashtra',
    type: 'State',
    districts: ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Chhatrapati Sambhajinagar (Aurangabad)', 'Solapur', 'Kolhapur', 'Amravati', 'Navi Mumbai', 'Nanded', 'Jalgaon', 'Sangli', 'Akola', 'Latur', 'Satara']
  },
  {
    name: 'Manipur',
    type: 'State',
    districts: ['Imphal West', 'Imphal East', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Ukhrul', 'Senapati', 'Kakching']
  },
  {
    name: 'Meghalaya',
    type: 'State',
    districts: ['Shillong', 'Tura', 'Jowai', 'Nongpoh', 'Williamnagar', 'Baghmara', 'Resubelpara']
  },
  {
    name: 'Mizoram',
    type: 'State',
    districts: ['Aizawl', 'Lunglei', 'Champhai', 'Serchhip', 'Kolasib', 'Lawngtlai', 'Siaha', 'Mamit']
  },
  {
    name: 'Nagaland',
    type: 'State',
    districts: ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha', 'Zunheboto', 'Mon', 'Phek', 'Chumoukedima']
  },
  {
    name: 'Odisha',
    type: 'State',
    districts: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Baripada', 'Jharsuguda', 'Angul']
  },
  {
    name: 'Punjab',
    type: 'State',
    districts: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali (SAS Nagar)', 'Hoshiarpur', 'Batala', 'Pathankot', 'Moga', 'Abohar', 'Malerkotla', 'Firozpur']
  },
  {
    name: 'Rajasthan',
    type: 'State',
    districts: ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Sri Ganganagar']
  },
  {
    name: 'Sikkim',
    type: 'State',
    districts: ['Gangtok', 'Namchi', 'Geyzing', 'Mangan', 'Pakyong', 'Soreng']
  },
  {
    name: 'Tamil Nadu',
    type: 'State',
    districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Erode', 'Vellore', 'Thoothukudi', 'Dindigul', 'Thanjavur', 'Kanchipuram']
  },
  {
    name: 'Telangana',
    type: 'State',
    districts: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar', 'Ramagundam', 'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Siddipet', 'Suryapet']
  },
  {
    name: 'Tripura',
    type: 'State',
    districts: ['Agartala', 'Dharmanagar', 'Udaipur', 'Kailashahar', 'Belonia', 'Khowai', 'Ambassa', 'Teliamura']
  },
  {
    name: 'Uttar Pradesh',
    type: 'State',
    districts: ['Lucknow', 'Kanpur', 'Varanasi', 'Noida / Greater Noida', 'Prayagraj (Allahabad)', 'Agra', 'Ghaziabad', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur', 'Gorakhpur', 'Jhansi', 'Ayodhya', 'Mathura']
  },
  {
    name: 'Uttarakhand',
    type: 'State',
    districts: ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Kashipur', 'Rishikesh', 'Nainital', 'Almora', 'Pithoragarh', 'Mussoorie']
  },
  {
    name: 'West Bengal',
    type: 'State',
    districts: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Bardhaman', 'Malda', 'Kharagpur', 'Midnapore', 'Darjeeling', 'Jalpaiguri', 'Nadia', 'Murshidabad']
  },

  // 8 Union Territories
  {
    name: 'Andaman and Nicobar Islands',
    type: 'Union Territory',
    districts: ['Port Blair', 'South Andaman', 'North & Middle Andaman', 'Nicobar']
  },
  {
    name: 'Chandigarh',
    type: 'Union Territory',
    districts: ['Chandigarh Central', 'Sector 17', 'Sector 35', 'Sector 43', 'Manimajra', 'Mohali Border']
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'Union Territory',
    districts: ['Daman', 'Diu', 'Silvassa']
  },
  {
    name: 'National Capital Territory of Delhi',
    type: 'Union Territory',
    districts: ['New Delhi', 'South Delhi', 'North Delhi', 'West Delhi', 'East Delhi', 'Dwarka', 'Rohini', 'Connaught Place', 'Saket', 'Janakpuri', 'Karol Bagh']
  },
  {
    name: 'Jammu and Kashmir',
    type: 'Union Territory',
    districts: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua', 'Pulwama', 'Kupwara', 'Budgam', 'Samba']
  },
  {
    name: 'Ladakh',
    type: 'Union Territory',
    districts: ['Leh', 'Kargil', 'Nubra', 'Zanskar']
  },
  {
    name: 'Lakshadweep',
    type: 'Union Territory',
    districts: ['Kavaratti', 'Agatti', 'Amini', 'Andrott', 'Minicoy']
  },
  {
    name: 'Puducherry',
    type: 'Union Territory',
    districts: ['Puducherry Town', 'Karaikal', 'Mahe', 'Yanam', 'Oulgaret']
  }
];

export interface SelectedLocation {
  state: string;
  district: string;
  formatted: string;
}

export const DEFAULT_LOCATION: SelectedLocation = {
  state: 'Maharashtra',
  district: 'Mumbai',
  formatted: 'Mumbai, Maharashtra'
};
