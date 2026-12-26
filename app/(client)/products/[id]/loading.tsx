import Container from "@/components/Container";
import styles from "@/components/ProductDetail.module.css";

export default function LoadingProduct() {
  const placeholder = styles.placeholder;

  return (
    <main className={styles.page}>
      <p className="sr-only" role="status">Loading product details</p>
      <div className={styles.intro} aria-hidden="true">
        <Container className="sm:px-6">
          <div className={styles.breadcrumb}>
            <span className={`${placeholder} h-5 w-44`} />
          </div>

          <div className={styles.panels}>
            <div className={styles.mainPanel}>
              <div className={styles.gallery}>
                <div className={styles.featuredImage} />
              </div>

              <div className={styles.purchase}>
                <span className={`${placeholder} mb-2 h-3 w-24`} />
                <span className={`${placeholder} h-9 w-4/5 sm:h-12`} />
                <span className={`${placeholder} mt-3 h-6 w-20`} />
                <span className={`${placeholder} mt-3 h-7 w-24`} />

                <div className={styles.purchaseControls}>
                  <div className={styles.quantityRow}>
                    <span className={`${placeholder} h-4 w-16`} />
                    <span className={`${placeholder} h-11 w-28`} />
                  </div>
                  <span className={`${placeholder} h-12 w-full`} />
                </div>
              </div>
            </div>

            <div className={styles.information}>
              <span className={`${placeholder} h-6 w-44`} />
              <span className={`${placeholder} mt-4 h-3 w-full`} />
              <span className={`${placeholder} mt-2 h-3 w-2/3`} />
            </div>
          </div>
        </Container>
      </div>
    </main>
  );
}
