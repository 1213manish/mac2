import { navLinks } from "../constants";

export default function NavigationBar() {
    return (
        <header>
            <nav>
                <img src="/logo.svg" alt="Apple logo" />

                <ul>
                    {navLinks.map((navItem) => (
                        <li key={navItem.label}>
                            <a href={navItem.label}>{navItem.label}</a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-5 sm:gap-7 max-sm:justify-end max-sm:flex-1 mr-4 lg:mr-8">
                    <button type="button" aria-label="Search">
                        <img src="/search.svg" alt="Search icon" width={18} height={18} />
                    </button>
                    <button type="button" aria-label="Shopping Cart">
                        <img src="/cart.svg" alt="Cart icon" width={18} height={18} />
                    </button>
                </div>
            </nav>
        </header>
    );
}
