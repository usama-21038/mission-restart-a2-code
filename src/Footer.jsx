import React from 'react';
import { FaFacebook } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IoIosMail } from 'react-icons/io';
import { RxLinkedinLogo } from 'react-icons/rx';

const Footer = () => {
        return (
            <footer className="bg-black text-white w-full relative">
                <div className="max-w-11/12 mx-auto px-6 pt-12 pb-4">
                    <div className="flex flex-col md:flex-row md:justify-between gap-8 border-b border-gray-700 pb-8">
                        <div className="md:w-1/4">
                            <h1 className="font-bold text-lg mb-2">CS — Ticket System</h1>
                            <p className="text-sm text-gray-300">A Customer Support (CS) Ticket System is a software tool used to manage customer issues and requests. When a customer reports a problem, a ticket is created with details like title, description, priority, and status. Support agents track and update the ticket until the issue is resolved. It helps teams organize work, respond faster, and improve customer satisfaction.</p>
                        </div>
                        <div className="md:w-1/6">
                            <h2 className="font-semibold mb-2">Company</h2>
                            <ul className="space-y-1 text-sm text-gray-300">
                                <li>About Us</li>
                                <li>Our Mission</li>
                                <li>Contact Sales</li>
                            </ul>
                        </div>
                        <div className="md:w-1/6">
                            <h2 className="font-semibold mb-2">Services</h2>
                            <ul className="space-y-1 text-sm text-gray-300">
                                <li>Products & Services</li>
                                <li>Customer Stories</li>
                                <li>Download Apps</li>
                            </ul>
                        </div>
                        <div className="md:w-1/6">
                            <h2 className="font-semibold mb-2">Information</h2>
                            <ul className="space-y-1 text-sm text-gray-300">
                                <li>Privacy Policy</li>
                                <li>Terms & Conditions</li>
                                <li>Join Us</li>
                            </ul>
                        </div>
                        <div className="md:w-1/6">
                            <h2 className="font-semibold mb-2">Social Links</h2>
                            <ul className="space-y-1 text-sm text-gray-300">
                                <li className="flex items-center gap-2"><span className="inline-block"></span><a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaXTwitter size={24} /></a> @CS — Ticket System</li>
                                <li className="flex items-center gap-2"><span className="inline-block"></span><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><RxLinkedinLogo size={24} /></a> @CS — Ticket System</li>
                                <li className="flex items-center gap-2"><span className="inline-block"></span><a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook size={24} /></a> @CS — Ticket System</li>
                                <li className="flex items-center gap-2"><span className="inline-block"></span><a href="https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&dsh=S-1187414672%3A1772680416058718&emr=1&followup=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&ifkv=ASfE1-pPSFGOJLq7Q9uPHiVqneuLRZ0sTD711Jn1hIs2XBUZ-WAnOuDEDiTlhpf0CdE4vlx2Dx8o1Q&osid=1&passive=1209600&service=mail&flowName=GlifWebSignIn&flowEntry=ServiceLogin#inbox"><IoIosMail size={26} /></a> support@cst.com</li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center pt-6 pb-2 text-sm text-gray-400">
                        © 2025 CS — Ticket System. All rights reserved.
                    </div>
                </div>
            </footer>
        );
};

export default Footer;