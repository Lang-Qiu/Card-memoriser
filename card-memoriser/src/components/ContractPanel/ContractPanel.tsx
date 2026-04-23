import styles from './ContractPanel.module.css';
import { ContractForm } from './ContractForm';
import { ContractSummary } from './ContractSummary';

export function ContractPanel() {
  return (
    <div className={styles.panel}>
      <ContractForm />
      <ContractSummary />
    </div>
  );
}
