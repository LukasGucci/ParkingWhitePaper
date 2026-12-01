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
      label: 'Defending our Home',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Executive Summary', href: `${PAPER}#executive-summary`},
    {type: 'link', label: '2. Problem Analysis', href: `${PAPER}#problem-analysis`},
    {type: 'link', label: '3. Survey Summary', href: `${PAPER}#survey-summary`},
    {type: 'link', label: '4. Solution', href: `${PAPER}#solution-ivmd`},
    {type: 'link', label: '5. Conclusion', href: `${PAPER}#conclusion`},
    {type: 'link', label: '6. Call to Action', href: `${PAPER}#call-to-action`},
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
