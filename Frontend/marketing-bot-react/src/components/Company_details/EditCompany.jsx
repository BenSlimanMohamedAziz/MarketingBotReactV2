import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext, AuthProvider } from '../../services/AuthContext';
import './EditCompany.css';


const EditCompany = () => {
    const { companyId } = useParams();
    const navigate = useNavigate();
    const { user, token } = useContext(AuthContext);
    
    const [formData, setFormData] = useState({
        name: '',
        slogan: '',
        description: '',
        website: '',
        phone_number: '',
        products: '',
        services: '',
        marketing_goals: [],
        target_age_groups: [],
        target_audience_types: [],
        target_business_types: [],
        target_geographics: [],
        preferred_platforms: [],
        special_events: [],
        marketing_challenges: [],
        brand_tone: '',
        monthly_budget: ''
    });
    
    const [logo, setLogo] = useState(null);
    const [currentLogo, setCurrentLogo] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [currentStep, setCurrentStep] = useState(1);

    // Form options
    const marketingGoalsOptions = [
        'Brand Awareness', 'Lead Generation', 'Sales Conversion', 
        'Customer Loyalty', 'Website Traffic', 'Product Launch'
    ];

    const targetAgeOptions = [
        'Teens (13-19)', 'Young Adults (20-29)', 'Adults (30-45)',
        'Middle-Aged (46-64)', 'Seniors (65+)', 'Men', 'Women'
    ];

    const targetTypeOptions = [
        'Families', 'Health-conscious', 'Fitness Enthusiasts', 'Students',
        'Content Creators', 'Working Professionals', 'Luxury Shoppers', 'Gamers',
        'Anime Fans', 'Travelers', 'Tech Enthusiasts', 'Beauty/Fashion Enthusiasts',
        'Pet Owners', 'Sports Fans', 'Art & Design Enthusiasts', 
        'Deal Seekers / Discount Hunters', 'Social Media Active Users', 'Foodies',
        'Investors / Finance Enthusiasts'
    ];

    const targetBusinessOptions = [
        'Hotels & Hospitality', 'Restaurants', 'Retailers', 'Corporate',
        'Educational', 'Startups', 'Freelancers / Solopreneurs', 
        'Healthcare Organizations', 'Manufacturers', 'Tech Companies',
        'Government/Public Sector', 'Enterprise Corporations (Large organizations)',
        'Small and Medium-sized Enterprises (SMEs)'
    ];

    const targetGeographicOptions = [
        'Local Market (city/town specific)', 'Regional (state/province)',
        'National', 'International', 'Remote / Digital-Only'
    ];

    const platformOptions = [
        'Instagram', 'LinkedIn', 'YouTube', 'Facebook', 'TikTok',
        'WhatsApp', 'Telegram', 'Snapchat', 'Threads', 'X'
    ];

    const specialEventsOptions = [
        'White Friday', 'Ramadan', 'Winter Sales', 'New Year\'s Sales',
        'Halloween Specials', 'Summer Sales'
    ];

    const challengesOptions = [
        'Low Engagement', 'Budget Issues', 'Strong Competition',
        'Lack of Strategy', 'Poor Online Presence',
        'No Marketing obstacles or challenges at the moment'
    ];

    const brandToneOptions = [
        'Professional', 'Friendly', 'Bold', 'Luxurious',
        'Playful', 'Innovative', 'Trustworthy'
    ];

    useEffect(() => {
        fetchCompanyData();
    }, [companyId]);

    const fetchCompanyData = async () => {
        try {
            const response = await fetch(`http://localhost:8000/api/company/${companyId}/edit`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch company data');
            }

            const data = await response.json();
            
            // Convert comma-separated strings to arrays for checkboxes
            setFormData({
                ...data,
                marketing_goals: data.marketing_goals ? data.marketing_goals.split(',') : [],
                target_age_groups: data.target_age_groups ? data.target_age_groups.split(',') : [],
                target_audience_types: data.target_audience_types ? data.target_audience_types.split(',') : [],
                target_business_types: data.target_business_types ? data.target_business_types.split(',') : [],
                target_geographics: data.target_geographics ? data.target_geographics.split(',') : [],
                preferred_platforms: data.preferred_platforms ? data.preferred_platforms.split(',') : [],
                special_events: data.special_events ? data.special_events.split(',') : [],
                marketing_challenges: data.marketing_challenges ? data.marketing_challenges.split(',') : []
            });
            
            setCurrentLogo(data.logo_url || '');
        } catch (err) {
            setError('Error loading company data');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCheckboxChange = (e) => {
        const { name, value, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: checked 
                ? [...prev[name], value]
                : prev[name].filter(item => item !== value)
        }));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        setLogo(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            const formDataToSend = new FormData();
            
            // Append all form data
            Object.keys(formData).forEach(key => {
                if (Array.isArray(formData[key])) {
                    formData[key].forEach(item => {
                        formDataToSend.append(key, item);
                    });
                } else {
                    formDataToSend.append(key, formData[key]);
                }
            });

            // Append logo if selected
            if (logo) {
                formDataToSend.append('logo', logo);
            }

            const response = await fetch(`http://localhost:8000/api/company/${companyId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formDataToSend
            });

            const result = await response.json();

            if (response.ok) {
                navigate(`/company/${companyId}`);
            } else {
                setError(result.detail || 'Failed to update company');
            }
        } catch (err) {
            setError('Error updating company');
            console.error('Error:', err);
        } finally {
            setSaving(false);
        }
    };

    const changeStep = (direction) => {
        const newStep = currentStep + direction;
        if (newStep >= 1 && newStep <= 5) {
            setCurrentStep(newStep);
        }
    };

    const progress = (currentStep / 5) * 100;

    if (loading) return <div className="loading">Loading company data...</div>;

    return (
        <div>
            <div className="header-actions">
                <Link to={`/company/${companyId}`} className="btn btn-secondary">Cancel</Link>
            </div>

            <div id="companyFormContainer">
                <h1>Editing Company Profile</h1>
                <h2>Update your company details <i className="fas fa-edit"></i></h2>

                <form onSubmit={handleSubmit} id="companyForm" encType="multipart/form-data">
                    <div className="progress-container">
                        <div className="progress-bar" id="progressBar" style={{ width: `${progress}%` }}></div>
                    </div>
                    
                    <p className="step-indicator" id="stepIndicator">Phase {currentStep} of 5</p>

                    {/* Step 1 - Company Basic Info */}
                    {currentStep === 1 && (
                        <div className="step active">
                            <div className="company-name-banner">
                                Editing Company's Profile
                            </div>

                            <div className="company-info-grid">
                                <div className="company-info-item">
                                    <label htmlFor="name">
                                        1. Company Name
                                        <span className="tooltip">(Your company's official name)</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        id="name" 
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="editable-text-field" 
                                        required 
                                        title="Company Name"
                                    />
                                </div>

                                <div className="company-info-item">
                                    <label htmlFor="website">
                                        2. Company Website/LinkedIn
                                        <span className="tooltip">(Optional)</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        name="website" 
                                        id="website" 
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        className="editable-text-field" 
                                        placeholder="example.com"
                                        title="Company Website"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone_number">
                                    3. Company Phone Number
                                    <span className="tooltip">(Required - include country code, e.g., +216 12 456 789)</span>
                                </label>
                                <div className="input-icon">
                                    <i className="fas fa-phone"></i>
                                    <input 
                                        type="tel" 
                                        name="phone_number" 
                                        id="phone_number" 
                                        value={formData.phone_number}
                                        onChange={handleInputChange}
                                        className="editable-text-field" 
                                        placeholder="+1 (555) 123-4567"
                                        title="Company Phone Number"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="slogan">
                                    4. Company Slogan/Tagline
                                    <span className="tooltip">(e.g., "Just Do It", "Think Different")</span>
                                </label>
                                <input 
                                    type="text" 
                                    name="slogan" 
                                    id="slogan" 
                                    value={formData.slogan}
                                    onChange={handleInputChange}
                                    placeholder="Enter your company slogan" 
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">
                                    5. Company Description
                                    <span className="tooltip">(What makes your business unique)</span>
                                </label>
                                <textarea 
                                    name="description" 
                                    id="description" 
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label htmlFor="products">
                                    6. Products Offered
                                    <span className="tooltip">(Separate with commas)</span>
                                </label>
                                <textarea 
                                    name="products" 
                                    id="products" 
                                    value={formData.products}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label htmlFor="services">
                                    7. Services Offered
                                    <span className="tooltip">(Separate with commas)</span>
                                </label>
                                <textarea 
                                    name="services" 
                                    id="services" 
                                    value={formData.services}
                                    onChange={handleInputChange}
                                    required
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {/* Step 2 - Marketing Goals & Demographics */}
                    {currentStep === 2 && (
                        <div className="step active">
                            <div className="form-group">
                                <label>
                                    8. Marketing Goals
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="checkbox-group required-checkbox">
                                    {marketingGoalsOptions.map(goal => (
                                        <label key={goal} className="checkbox-container">
                                            {goal}
                                            <input 
                                                type="checkbox" 
                                                name="marketing_goals" 
                                                value={goal}
                                                checked={formData.marketing_goals.includes(goal)}
                                                onChange={handleCheckboxChange}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>
                                    9. Target Audience - Demographics
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="audience-category required-checkbox">
                                    <h4><i className="fas fa-user-friends"></i> Demographics</h4>
                                    <div className="checkbox-group">
                                        {targetAgeOptions.map(age => (
                                            <label key={age} className="checkbox-container">
                                                {age}
                                                <input 
                                                    type="checkbox" 
                                                    name="target_age_groups" 
                                                    value={age}
                                                    checked={formData.target_age_groups.includes(age)}
                                                    onChange={handleCheckboxChange}
                                                />
                                                <span className="checkmark"></span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3 - Target Audience Types */}
                    {currentStep === 3 && (
                        <div className="step active">
                            <div className="form-group">
                                <label>
                                    10. Target Audience - Customer Types (B2C)
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="audience-category required-checkbox">
                                    <h4><i className="fas fa-users"></i> Customer Types (B2C)</h4>
                                    <div className="checkbox-group">
                                        {targetTypeOptions.map(type => (
                                            <label key={type} className="checkbox-container">
                                                {type}
                                                <input 
                                                    type="checkbox" 
                                                    name="target_audience_types" 
                                                    value={type}
                                                    checked={formData.target_audience_types.includes(type)}
                                                    onChange={handleCheckboxChange}
                                                />
                                                <span className="checkmark"></span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 4 - Business Types, Geographics & Platforms */}
                    {currentStep === 4 && (
                        <div className="step active">
                            <div className="form-group">
                                <label>
                                    11. Target Audience - Businesses & Organizations (B2B)
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="audience-category required-checkbox">
                                    <h4><i className="fas fa-building"></i> Businesses & Organizations (B2B)</h4>
                                    <div className="checkbox-group">
                                        {targetBusinessOptions.map(business => (
                                            <label key={business} className="checkbox-container">
                                                {business}
                                                <input 
                                                    type="checkbox" 
                                                    name="target_business_types" 
                                                    value={business}
                                                    checked={formData.target_business_types.includes(business)}
                                                    onChange={handleCheckboxChange}
                                                />
                                                <span className="checkmark"></span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>
                                    12. Target Audience - Geographics
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="audience-category required-checkbox">
                                    <h4><i className="fas fa-earth"></i> Geographics</h4>
                                    <div className="checkbox-group">
                                        {targetGeographicOptions.map(geo => (
                                            <label key={geo} className="checkbox-container">
                                                {geo}
                                                <input 
                                                    type="checkbox" 
                                                    name="target_geographics" 
                                                    value={geo}
                                                    checked={formData.target_geographics.includes(geo)}
                                                    onChange={handleCheckboxChange}
                                                />
                                                <span className="checkmark"></span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>
                                    13. Preferred Marketing Platforms
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="checkbox-group required-checkbox">
                                    {platformOptions.map(platform => (
                                        <label key={platform} className="checkbox-container">
                                            {platform}
                                            <input 
                                                type="checkbox" 
                                                name="preferred_platforms" 
                                                value={platform}
                                                checked={formData.preferred_platforms.includes(platform)}
                                                onChange={handleCheckboxChange}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="brand_tone">
                                    14. Brand Tone/Voice
                                    <span className="tooltip">(Select your brand's personality)</span>
                                </label>
                                <div className="select-wrapper">
                                    <select 
                                        name="brand_tone" 
                                        id="brand_tone" 
                                        value={formData.brand_tone}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select brand tone</option>
                                        {brandToneOptions.map(tone => (
                                            <option key={tone} value={tone}>{tone}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 5 - Events, Challenges, Budget & Logo */}
                    {currentStep === 5 && (
                        <div className="step active">
                            <div className="form-group">
                                <label>
                                    15. Special Events/Seasons
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="checkbox-group">
                                    {specialEventsOptions.map(event => (
                                        <label key={event} className="checkbox-container">
                                            {event}
                                            <input 
                                                type="checkbox" 
                                                name="special_events" 
                                                value={event}
                                                checked={formData.special_events.includes(event)}
                                                onChange={handleCheckboxChange}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>
                                    16. Marketing Challenges
                                    <span className="tooltip">(Select all that apply)</span>
                                </label>
                                <div className="checkbox-group">
                                    {challengesOptions.map(challenge => (
                                        <label key={challenge} className="checkbox-container">
                                            {challenge}
                                            <input 
                                                type="checkbox" 
                                                name="marketing_challenges" 
                                                value={challenge}
                                                checked={formData.marketing_challenges.includes(challenge)}
                                                onChange={handleCheckboxChange}
                                            />
                                            <span className="checkmark"></span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="monthly_budget">
                                    17. Monthly Marketing Budget
                                    <span className="tooltip">(Please specify currency if not USD)</span>
                                </label>
                                <div className="input-with-icon">
                                    <i className="fas fa-dollar-sign"></i>
                                    <input 
                                        type="number" 
                                        name="monthly_budget" 
                                        id="monthly_budget" 
                                        value={formData.monthly_budget}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="logo">
                                    18. Update Company Logo
                                    <span className="tooltip">(Leave empty to keep current logo)</span>
                                </label>
                                <div className="file-upload">
                                    <input 
                                        type="file" 
                                        name="logo" 
                                        id="logo" 
                                        accept="image/png, image/jpeg"
                                        onChange={handleLogoChange}
                                    />
                                    <label htmlFor="logo" className="file-upload-label">
                                        <i className="fas fa-cloud-upload-alt"></i>
                                        <span>Choose new logo</span>
                                    </label>
                                    <span className="file-name" id="fileName">
                                        {logo ? logo.name : 'No file chosen'}
                                    </span>
                                </div>
                                {currentLogo && (
                                    <div className="current-logo">
                                        <p>Current Logo:</p>
                                        <img src={currentLogo} alt="Current Logo" style={{ maxHeight: '100px' }} />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="navigation">
                        <button 
                            type="button" 
                            id="prevBtn" 
                            onClick={() => changeStep(-1)}
                            style={{ display: currentStep === 1 ? 'none' : 'inline-block' }}
                        >
                            Previous
                        </button>
                        <button 
                            type="button" 
                            id="nextBtn" 
                            onClick={() => changeStep(1)}
                            style={{ display: currentStep === 5 ? 'none' : 'inline-block' }}
                        >
                            Next
                        </button>
                        {currentStep === 5 && (
                            <button 
                                type="submit" 
                                id="saveBtn" 
                                className="btn-save"
                                disabled={saving}
                            >
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                        )}
                        <button 
                            type="button" 
                            onClick={() => navigate(`/company/${companyId}`)}
                        >
                            Cancel
                        </button>
                    </div>

                    {error && <div className="error-message">{error}</div>}
                </form>
            </div>
        </div>
    );
};

export default EditCompany;