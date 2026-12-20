// Sample profiles shown only while no backend is connected (VITE_API_URL is empty).
// They are clearly labelled "Sample" on the site. Once the backend is live,
// real profiles from the database are shown instead and this file is unused.
// Sample profiles use an initials avatar instead of a photo.

export const isApiConfigured = Boolean(import.meta.env.VITE_API_URL);

// Initials avatar (e.g. "PS") in the site's pink theme, as an inline image.
export const avatarSrc = (name = '') => {
    const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='#FCE7F3'/><text x='50%' y='54%' font-family='sans-serif' font-size='110' fill='#DB2777' text-anchor='middle' dominant-baseline='middle'>${initials}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const p = (n, type, name, age, occupation, city, about, premium = false) => ({
    _id: `sample-${n}`,
    bioData_id: n,
    bioData_type: type,
    name,
    profile_image: avatarSrc(name),
    age,
    occupation,
    permanent_division: city,
    present_division: city,
    about,
    premium,
    isSample: true,
});

export const sampleBiodatas = [
    p(1, 'Female', 'Priya Sharma', 26, 'Software Engineer', 'Delhi', 'Family-oriented and cheerful, Priya works in tech and loves classical dance, travel and cooking with her family on weekends.', true),
    p(2, 'Male', 'Rahul Verma', 29, 'Chartered Accountant', 'Mumbai', 'Rahul is a calm, grounded CA who enjoys cricket, old Hindi songs and spending time with his parents and younger sister.', true),
    p(3, 'Female', 'Ananya Iyer', 25, 'Doctor', 'Chennai', 'Ananya is a doctor who values honesty and kindness. She enjoys Carnatic music, reading and volunteering at health camps.', true),
    p(4, 'Male', 'Arjun Singh', 30, 'Army Officer', 'Jaipur', 'Disciplined and warm-hearted, Arjun comes from a close-knit Rajput family and enjoys horse riding, fitness and travel.', true),
    p(5, 'Female', 'Sneha Patel', 27, 'Teacher', 'Ahmedabad', 'Sneha teaches primary school and loves children, garba, gardening and trying new Gujarati recipes with her mother.', true),
    p(6, 'Male', 'Vikram Reddy', 31, 'Business Owner', 'Hyderabad', 'Vikram runs his family business and believes in traditional values with a modern outlook. He enjoys long drives and Telugu cinema.', true),
    p(7, 'Female', 'Kavya Nair', 24, 'Architect', 'Kochi', 'Kavya is a creative architect who loves sketching, Kerala backwaters and quiet evenings with family and friends.'),
    p(8, 'Male', 'Rohan Gupta', 28, 'Bank Manager', 'Lucknow', 'Rohan is soft-spoken and responsible, enjoys badminton and street food, and is looking for an understanding life partner.'),
    p(9, 'Female', 'Meera Joshi', 26, 'Fashion Designer', 'Pune', 'Meera designs ethnic wear, loves festivals and colours, and wants a partner who respects family and personal growth.'),
    p(10, 'Male', 'Aditya Kulkarni', 30, 'Civil Engineer', 'Nagpur', 'Aditya is a practical engineer who enjoys trekking, photography and celebrating Ganesh Chaturthi with his large family.'),
    p(11, 'Female', 'Pooja Mehta', 27, 'Pharmacist', 'Surat', 'Pooja is caring and organised, loves music and travelling, and is close to her parents and grandparents.'),
    p(12, 'Male', 'Karan Malhotra', 29, 'Marketing Manager', 'Chandigarh', 'Karan is outgoing and family-loving, enjoys bhangra, football and weekend trips to the hills.'),
    p(13, 'Female', 'Divya Rao', 25, 'Data Analyst', 'Bengaluru', 'Divya is curious and kind, loves books and filter coffee, and is looking for a respectful and supportive partner.'),
    p(14, 'Male', 'Siddharth Das', 31, 'Professor', 'Kolkata', 'Siddharth teaches literature, loves Rabindra Sangeet and adda with friends, and values simplicity and honesty.'),
    p(15, 'Female', 'Ritika Agarwal', 26, 'Lawyer', 'Indore', 'Ritika is a confident lawyer who enjoys cooking, yoga and family get-togethers, and believes in equal partnership.'),
];

export const sampleCities = [...new Set(sampleBiodatas.map(b => b.permanent_division))].sort();

// Mimics the backend's /biodatas response: { biodatas, totalCount }
export const getSampleBiodatas = ({ limit = 9, offset = 0, ageMin = 18, ageMax = 60, bioDataType = '', division = '' } = {}) => {
    const filtered = sampleBiodatas.filter(b =>
        b.age >= ageMin && b.age <= ageMax &&
        (!bioDataType || b.bioData_type === bioDataType) &&
        (!division || b.permanent_division === division)
    );
    return { biodatas: filtered.slice(offset, offset + limit), totalCount: filtered.length };
};

// Shows the initials avatar if a profile photo fails to load.
export const avatarFallback = (event, name = '') => {
    const img = event.currentTarget;
    img.onerror = null;
    img.src = avatarSrc(name);
};
