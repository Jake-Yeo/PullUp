import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../redux/user/userActions";
import { useToast } from "../components/toast/ToastProvider";
import "./OnboardingPage.css";

const OnboardingPage = () => {
    const { user: auth0User, logout } = useAuth0();
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        if (!auth0User) {
            navigate("/", { replace: true });
        }
    }, [auth0User])

    const [formData, setFormData] = useState({
        name: "",
        username: "",
        age: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.username.trim() || !formData.age || !auth0User?.sub || !auth0User?.email) {
            showToast({
                message: "Missing required profile information",
                variant: 'error',
                autoDismiss: true,
            })
            return;
        }

        const parsedAge = parseInt(formData.age, 10);
        if (isNaN(parsedAge) || parsedAge < 16) {
            showToast({
                message: "Age must be 16 or greater!",
                variant: 'error',
                autoDismiss: true,
            })
            return;
        }

        try {
            setIsSubmitting(true);

            await createUser(
                formData.name.trim(),
                formData.username.trim(),
                auth0User.email.trim(),
                parsedAge
            );

            showToast({
                message: 'Profile created successfully',
                variant: 'success',
                autoDismiss: true,
            })
            navigate("/");
        } catch (error: any) {
            console.error(error);
            showToast({
                message: error,
                variant: 'error',
                autoDismiss: true,
            })
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="onboarding-container">
            <div className="onboarding-card">
                <h2>Complete Your Profile</h2>
                <p>Just a few more details before you can access your dashboard.</p>

                <form onSubmit={handleSubmit} className="onboarding-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={auth0User?.email || ""}
                            disabled
                            className="disabled-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            pattern="(?!\s+$)[a-zA-Z\s.']+"
                            title="Name can only contain alphanumeric characters, and periods"
                        />
                    </div>

                    {/* New Username Field */}
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            pattern="[a-zA-Z0-9\._\-]+"
                            title="Username can only contain alphanumeric characters, hyphens, underscore, and periods"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="age">Age</label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            min="16"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="submit-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Creating Profile..." : "Finish Onboarding"}
                    </button>
                </form>

                <button
                    onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                    className="cancel-btn"
                >
                    Cancel & Log Out
                </button>
            </div>
        </div>
    );
};

export default OnboardingPage;