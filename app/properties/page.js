import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';

export const metadata = {
    title: 'Properties | Chapra Club',
    description: 'Explore our exclusive collection of luxury properties.',
};

export default function PropertiesPage() {
    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 className="section-title">Our Properties</h1>
            <p className="section-subtitle">Discover your dream home in our exclusive collection.</p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '30px',
                marginTop: '40px'
            }}>
                {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>
        </div>
    );
}
