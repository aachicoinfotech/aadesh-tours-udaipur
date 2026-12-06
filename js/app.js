// js/app.js - Main Application Router & Controller for Aadesh Tours Fleet OS
window.App = {
    currentTab: 'dashboard',
    _initialized: false,

    init: function() {
        if (!this._initialized) {
            this.setupNavigation();
            this._initialized = true;
        }
        this.navigateTo(this.currentTab || 'dashboard');
    },

    setupNavigation: function() {
        const navItems = [
            { id: 'nav-dashboard', tab: 'dashboard' },
            { id: 'nav-fleet', tab: 'fleet' },
            { id: 'nav-trips', tab: 'trips' },
            { id: 'nav-dutyslip', tab: 'dutyslip' },
            { id: 'nav-billing', tab: 'billing' },
            { id: 'nav-daybook', tab: 'daybook' },
            { id: 'nav-reports', tab: 'reports' },
            { id: 'nav-settings', tab: 'settings' }
        ];

        navItems.forEach(item => {
            const el = document.getElementById(item.id);
            if (el && !el.dataset.bound) {
                el.dataset.bound = 'true';
                el.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.navigateTo(item.tab);
                });
            }
        });
    },

    navigateTo: function(tabName) {
        this.currentTab = tabName;

        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.remove('text-amber-400');
            el.classList.add('text-slate-400');
        });
        const activeNav = document.getElementById(`nav-${tabName}`);
        if (activeNav) {
            activeNav.classList.remove('text-slate-400');
            activeNav.classList.add('text-amber-400');
        }

        const container = document.getElementById('main-content');
        if (!container) return;

        container.innerHTML = '';

        switch (tabName) {
            case 'dashboard':
                if (window.DashboardView && typeof window.DashboardView.render === 'function') {
                    window.DashboardView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Dashboard View Loading...</div>`;
                }
                break;
            case 'fleet':
                if (window.FleetView && typeof window.FleetView.render === 'function') {
                    window.FleetView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Fleet View Loading...</div>`;
                }
                break;
            case 'trips':
                if (window.TripsView && typeof window.TripsView.render === 'function') {
                    window.TripsView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Trips View Loading...</div>`;
                }
                break;
            case 'dutyslip':
                if (window.DutySlipView && typeof window.DutySlipView.render === 'function') {
                    window.DutySlipView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Duty Slip View Loading...</div>`;
                }
                break;
            case 'billing':
                if (window.BillingView && typeof window.BillingView.render === 'function') {
                    window.BillingView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Billing View Loading...</div>`;
                }
                break;
            case 'daybook':
                if (window.DaybookView && typeof window.DaybookView.render === 'function') {
                    window.DaybookView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Daybook View Loading...</div>`;
                }
                break;
            case 'reports':
                if (window.ReportsView && typeof window.ReportsView.render === 'function') {
                    window.ReportsView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Reports View Loading...</div>`;
                }
                break;
            case 'settings':
                if (window.SettingsView && typeof window.SettingsView.render === 'function') {
                    window.SettingsView.render('main-content');
                } else {
                    container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Settings View Loading...</div>`;
                }
                break;
            default:
                container.innerHTML = `<div class="vault-card text-center text-slate-400 py-10">Module not found.</div>`;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (window.App && typeof window.App.setupNavigation === 'function') {
        window.App.setupNavigation();
    }
});
