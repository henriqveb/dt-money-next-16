'use client';
import { BodyContainer } from "@/components/BodyContainer";
import { CardContainer } from "@/components/CardContainer";
import { FormModal } from "@/components/FormModal";
import { Header } from "@/components/Header";
import { Table } from "@/components/Table";
import { ConfirmModal } from "@/components/ConfirmModal";
import { ITransaction, TotalCard } from "@/types/transaction";
import { useMemo, useState } from "react";

const transactions:ITransaction[] = [
  {
    id: "1",
    title: "Salário",
    price: 5000,
    category: "Trabalho",
    type: "INCOME",
    data: new Date("2024-06-01"),
  },
  {
    id: "2",
    title: "Aluguel",
    price: 1500,
    category: "Moradia",
    type: "OUTCOME",
    data: new Date("2024-06-05"),
  },
  {
    id: "3",
    title: "Supermercado",
    price: 300,
    category: "Alimentação",
    type: "OUTCOME",
    data: new Date("2024-06-10"),
  },
  {
    id: "4",
    title: "Freelance",
    price: 1200,
    category: "Trabalho",
    type: "INCOME",
    data: new Date("2024-06-15"),
  }
];

export default function Home() {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [transactionToEdit, setTransactionToEdit] = useState<ITransaction | undefined>(undefined);
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [transactionToDelete, setTransactionToDelete] = useState<ITransaction | undefined>(undefined);

  const [transactionData, setTransactionData] = useState(transactions);

  const handleSaveTransaction = (transaction: ITransaction) => {
    if (transactionToEdit) {
      setTransactionData((prevState) => prevState.map(t => t.id === transaction.id ? transaction : t));
    } else {
      setTransactionData((prevState) => [...prevState, transaction]);
    }
  }

  const handleDeleteTransaction = () => {
    if (transactionToDelete) {
      setTransactionData((prevState) => prevState.filter(t => t.id !== transactionToDelete.id));
      setIsConfirmModalOpen(false);
      setTransactionToDelete(undefined);
    }
  }

  const openEditModal = (transaction: ITransaction) => {
    setTransactionToEdit(transaction);
    setIsFormModalOpen(true);
  }

  const openDeleteModal = (transaction: ITransaction) => {
    setTransactionToDelete(transaction);
    setIsConfirmModalOpen(true);
  }

  const closeFormModal = () => {
    setIsFormModalOpen(false);
    setTransactionToEdit(undefined);
  }

  const calculaTotal = useMemo(() => {
    const totals = transactionData.reduce<TotalCard>((acc, transaction) => {
      if (transaction.type === "INCOME") {
        acc.income += transaction.price;
        acc.total += transaction.price;
      } else {
        acc.outcome += transaction.price;
        acc.total -= transaction.price;
      }
      return acc;
    }, { total: 0, income: 0, outcome: 0 })

    return totals;
  }, [transactionData]);
  
  return (
    <div className="h-full min-h-screen">
      <Header handleOpenFormModal={() => { setTransactionToEdit(undefined); setIsFormModalOpen(true); }}/>
      <BodyContainer>
         <CardContainer totalValues={calculaTotal} />
         <Table data={transactionData} onEdit={openEditModal} onDelete={openDeleteModal} />
      </BodyContainer>
      {isFormModalOpen && <FormModal 
          closeModal={closeFormModal} 
          title={transactionToEdit ? "Editar Transação" : "Criar Transação"} 
          saveTransaction={handleSaveTransaction}
          transactionToEdit={transactionToEdit} />}
      {isConfirmModalOpen && <ConfirmModal
          closeModal={() => { setIsConfirmModalOpen(false); setTransactionToDelete(undefined); }}
          onConfirm={handleDeleteTransaction}
          title="Excluir Transação"
          description="Tem certeza que deseja excluir esta transação?" />}
    </div>
  );
}
