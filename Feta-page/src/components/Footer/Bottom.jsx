import React from 'react'
import "./bottom.css"

const Bottom = () => {
    return (
        <footer className="site_footer">
            <div className="footer_inner">
                <p className="footer_question">
                    Questions? <a href="tel:001800000000">Call 000-800-000-0000</a>
                </p>

                <nav className="footer_links" aria-label="Footer navigation">
                    <a href="/faq">FAQ</a>
                    <a href="/help">Help Center</a>
                    <a href="/account">Account</a>
                    <a href="/media-center">Media Center</a>
                    <a href="/investor-relations">Investor Relations</a>
                    <a href="/jobs">Jobs</a>
                    <a href="/gift-cards">Gift Cards</a>
                    <a href="/ways-to-watch">Ways to Watch</a>
                    <a href="/terms">Terms of Use</a>
                    <a href="/privacy">Privacy</a>
                    <a href="/cookies">Cookie Preferences</a>
                    <a href="/corporate">Corporate Information</a>
                    <a href="/contact">Contact Us</a>
                    <a href="/speed-test">Speed Test</a>
                    <a href="/legal">Legal Notices</a>
                    <a href="/only-on-feta">Only on Feta Movies</a>
                </nav>

                <label className="language_select">
                    <span className="material-symbols-outlined language_globe" aria-hidden="true">language</span>
                    <select aria-label="Language">
                        <option>English</option>
                        <option>Amharic</option>
                    </select>
                    <span className="material-symbols-outlined language_arrow" aria-hidden="true">arrow_drop_down</span>
                </label>

                <p className="footer_brand">Feta Movies Ethiopia</p>
            </div>
        </footer>
    )
}
export default Bottom