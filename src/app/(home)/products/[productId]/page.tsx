import { pathOr } from 'ramda';
import React from 'react';

import Breadcrumbs from '@/components/Breadcrumbs';
import GuideSection from '@/components/home/sections/Guide';
import RelatedProducts from '@/components/products/RelatedProducts';
import SectionProduct from '@/components/products/SectionProductHeader';
import { products } from '@/data/content';
import ButtonLink from '@/shared/Button/ButtonLink';

type Props = {
  params: Promise<{ productId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const getProductData = (slug: string) => {
  return products.find((item) => item.slug === slug);
};

const page = async (props: Props) => {
  const { productId } = await props.params;
  const selectedProduct = getProductData(productId);

  const breadcrumbItems = [
    { title: <ButtonLink href="/">Home</ButtonLink> },
    {
      title: (
        <ButtonLink
          href={`/collections/${pathOr('', ['category'], selectedProduct)}`}
        >
          {pathOr('', ['category'], selectedProduct)}
        </ButtonLink>
      ),
    },
    { title: pathOr('', ['name'], selectedProduct) },
  ];

  return (
    <main>
      <div className="container ">
        <div className="mb-6">
          <Breadcrumbs Items={breadcrumbItems} />
        </div>

        <div className="mb-20">
          <SectionProduct
            name={pathOr('', ['name'], selectedProduct)}
            shots={pathOr([], ['shots'], selectedProduct)}
            prevPrice={pathOr(0, ['previousPrice'], selectedProduct)}
            currentPrice={pathOr(0, ['currentPrice'], selectedProduct)}
          />
        </div>
      </div>
      <RelatedProducts />
      <GuideSection />
    </main>
  );
};

export default page;
