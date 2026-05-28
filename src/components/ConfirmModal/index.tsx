import { ITransaction } from "@/types/transaction";

export type ConfirmModalProps = {
    title: string;
    description: string;
    closeModal: () => void;
    onConfirm: () => void;
}

export const ConfirmModal = ({ title, description, closeModal, onConfirm }: ConfirmModalProps) => {
    return (
        <div 
            className="relative z-10 min-w-xl"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
           <div className="fixed inset-0 bg-gray-700 opacity-75 transition-opacity "
               aria-hidden="true"
            />
    
           <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
               <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                    <div className="relative transform overflow-hidden rounded-lg bg-modal text-left shadow-xl sm:w-full sm:max-w-lg">
                        <button type="button" className="absolute top-0 right-0 mt-4 mr-5 text-gray-400 hover:text-gray-600"
                         onClick={closeModal}
                         aria-label="Fechar"
                        >
                            <span className="text-2xl">&times;</span>
                        </button>
    
                         <div className="bg-modal px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            <div className="sm:flex sm:items-start">
                                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                                    <h1
                                        className="font-semibold leading-9 text-title text-2xl"
                                        id="modal-title"
                                    >
                                        {title}
                                    </h1>
                                    <div className="mt-2">
                                        <p className="text-sm text-gray-500">{description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-modal px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                            <button
                                type="button"
                                className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto"
                                onClick={onConfirm}
                            >
                                Confirmar
                            </button>
                            <button
                                type="button"
                                className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                                onClick={closeModal}
                            >
                                Cancelar
                            </button>
                        </div>
                    </div>
               </div>
            </div> 
        </div>
      )
}
