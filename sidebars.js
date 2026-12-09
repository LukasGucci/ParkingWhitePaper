// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/iv-parking';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'iv-parking',
      label: 'Parking Reimagined',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Executive Summary', href: `${PAPER}#executive-summary`},
    {
      type: 'category',
      label: '2. Problem Analysis',
      collapsible: true,
      collapsed: true,
      items: [
        {type: 'link', label: '2.1 - Universal Parking Issue', href: `${PAPER}#universal-parking-issue`, className: 'sidebar-subitem'},
        {type: 'link', label: '2.2 - The Problem with Parking in IV', href: `${PAPER}#problem-in-iv`, className: 'sidebar-subitem'},
        {type: 'link', label: '2.3 - Dangers of Parking Illegally', href: `${PAPER}#dangers-of-parking-illegally`, className: 'sidebar-subitem'},
        {type: 'link', label: '2.4 - Impact on Residents and Students', href: `${PAPER}#impact-on-residents`, className: 'sidebar-subitem'},
        {type: 'link', label: "2.5 - Why More Parking Garages Aren't The Answer", href: `${PAPER}#garages`, className: 'sidebar-subitem'},
      ],
    },
    {
      type: 'category',
      label: '3. Survey Summary',
      collapsible: true,
      collapsed: true,
      items: [
        {type: 'link', label: '3.1 - Survey Objectives', href: `${PAPER}#survey-objectives`, className: 'sidebar-subitem'},
        {type: 'link', label: '3.2 - Survey Design', href: `${PAPER}#survey-design`, className: 'sidebar-subitem'},
        {type: 'link', label: '3.3 - Survey Sample', href: `${PAPER}#survey-sample`, className: 'sidebar-subitem'},
        {type: 'link', label: '3.4 - Survey Analysis', href: `${PAPER}#Car Owner vs. Pedestrian Survey Findings`, className: 'sidebar-subitem'},
        {type: 'link', label: '3.5 - Key Takeaways', href: `${PAPER}#key-takeaways`, className: 'sidebar-subitem'},
      ],
    },
    {
      type: 'category',
      label: '4. Solution',
      collapsible: true,
      collapsed: true,
      items: [
        {type: 'link', label: '4.1 - Institutional Collaboration: County, IVCSD, and UCSB', href: `${PAPER}#institutional-collaboration`, className: 'sidebar-subitem'},
        {type: 'link', label: '4.2 - Curb Management: Residential Permits & Virtual Parking Meters', href: `${PAPER}#curb-management`, className: 'sidebar-subitem'},
        {type: 'link', label: '4.3 - Automated Enforcement: Scooter-Based LPR Patrols', href: `${PAPER}#lpr-enforcement`, className: 'sidebar-subitem'},
        {type: 'link', label: '4.4 - UCSB Supply Relief: Overnight Permit Expansion', href: `${PAPER}#ucsb-collaboration`, className: 'sidebar-subitem'},
        {type: 'link', label: '4.5 - Digital Infrastructure: Software-Driven Tracking', href: `${PAPER}#digital-infrastructure`, className: 'sidebar-subitem'},
        {type: 'link', label: '4.6 - Financial Sustainability: Reinvestment and Participatory Governance', href: `${PAPER}#reinvestment-governance`, className: 'sidebar-subitem'},
      ],
    },
    {type: 'link', label: '5. Conclusion', href: `${PAPER}#conclusion`},
    {type: 'link', label: '6. Call to Action', href: `${PAPER}#call-to-action`},
    {type: 'link', label: 'References', href: `${PAPER}#references`, className: 'sidebar-contents-minor'},
  ],
};

export default sidebars;
