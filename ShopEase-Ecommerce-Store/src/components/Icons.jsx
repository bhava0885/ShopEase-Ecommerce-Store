// Small inline SVG icons (no icon library needed)
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const CartIcon = () => (<svg {...base}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6" /></svg>);
export const SearchIcon = () => (<svg {...base}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>);
export const MenuIcon = () => (<svg {...base}><path d="M3 6h18M3 12h18M3 18h18" /></svg>);
export const CloseIcon = () => (<svg {...base}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const TrashIcon = () => (<svg {...base}><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>);
export const ArrowLeftIcon = () => (<svg {...base}><path d="M19 12H5M12 19l-7-7 7-7" /></svg>);
export const ArrowRightIcon = () => (<svg {...base}><path d="M5 12h14M12 5l7 7-7 7" /></svg>);
export const TruckIcon = () => (<svg {...base}><path d="M1 3h13v13H1zM14 8h4l3 3v5h-7" /><circle cx="5.5" cy="18.5" r="1.8" /><circle cx="17.5" cy="18.5" r="1.8" /></svg>);
export const ShieldIcon = () => (<svg {...base}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>);
export const RefreshIcon = () => (<svg {...base}><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" /></svg>);
export const HeadsetIcon = () => (<svg {...base}><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" /></svg>);
export const BagIcon = () => (<svg {...base}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>);
