import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '../components/Layout';
import React from 'react';

// TODO: Replace this array with the list of provided slugs
const SLUGS = [
  'WhoWeAre',
  'MeetTheTeam',
  'RecentlyFundedDeals',
  'GetFinancing',
  'Loans',
  'Leases',
  'WorkingCapital',
  'VendorsAndDealers',
  'ThirdPartyOriginators',
  'CommercialTruckFinancing',
  'CommercialTrailerFinancing',
  'AgriculturalEquipmentLoans',
  'MedicalEquipmentFinancing',
  'MedicalTransportationFinancing',
  'ConstructionEquipmentLoans',
  'ManufacturingEquipmentFinancing',
  'LandscapingEquipmentLoans',
  'AutoRepairEquipmentFinancing',
  'PrintingEquipmentFinancing',
  'WasteRecyclingEquipment',
  'OtherBusinessEquipmentFinancing',
  'FinanceCalculator',
  'Section179Calculator',
  'FAQ',
];

type PageProps = {
  slug: string;
};

export default function Page({ slug }: PageProps) {
  return (
    <Layout>
      <h1>{slug}</h1>
      <p>Placeholder page for {slug}</p>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = SLUGS.map((slug) => ({ params: { slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<PageProps> = async ({ params }) => {
  const slug = params?.slug as string;
  return { props: { slug } };
};
