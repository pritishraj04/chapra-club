import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { properties } from '@/data/properties';
import FloorPlanViewer from '@/components/FloorPlanViewer';

export async function generateMetadata({ params }) {
    const { id } = await params;
    const property = properties.find(p => p.id === parseInt(id));
    if (!property) return { title: 'Property Not Found' };
    return {
        title: `${property.title} | Chapra Club`,
        description: property.description,
    };
}

export default async function PropertyDetail({ params }) {
    const { id } = await params;
    const property = properties.find(p => p.id === parseInt(id));

    if (!property) {
        notFound();
    }

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <Link href="/properties" style={{ display: 'inline-block', marginBottom: '20px', color: '#666' }}>
                ← Back to Properties
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
                <div style={{ position: 'relative', height: '400px', borderRadius: '10px', overflow: 'hidden' }}>
                    <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                    />
                </div>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'var(--primary-color)' }}>{property.title}</h1>
                    <div style={{ fontSize: '1.5rem', color: 'var(--accent-color)', fontWeight: '600', marginBottom: '20px' }}>
                        {property.price}
                    </div>
                    <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '30px' }}>
                        {property.description}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '30px' }}>
                        <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
                            <strong>Bedrooms:</strong> {property.beds}
                        </div>
                        <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
                            <strong>Bathrooms:</strong> {property.baths}
                        </div>
                        <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
                            <strong>Area:</strong> {property.area} sqft
                        </div>
                    </div>

                    <h3>Features</h3>
                    <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginTop: '10px', color: '#555' }}>
                        {property.features.map((feature, index) => (
                            <li key={index} style={{ marginBottom: '5px' }}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div style={{ marginTop: '60px' }}>
                <h2 className="section-title">Floor Plans</h2>
                <p className="section-subtitle">Visualize the layout of your future home.</p>
                <FloorPlanViewer plans={property.floorPlans} />
            </div>
        </div>
    );
}
