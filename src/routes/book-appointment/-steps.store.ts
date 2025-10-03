import { create } from 'zustand'
// import { persist } from 'zustand/middleware'
import type { AppointmentBaseData, AppointmentData, CatComplementaryData, DogComplementaryData } from './-steps.utils.ts'

 
type CurrentStep = 0 | 1 | 2

export type BookAppointmentState = {
  currentStep: CurrentStep
  setCurrentStep: (step: CurrentStep) => void
  // Base data
  data: AppointmentData
  setBaseData: (baseData: AppointmentBaseData) => void
  // Complementary data
  setCatComplementaryData: (data: CatComplementaryData) => void
  setDogComplementaryData: (data: DogComplementaryData) => void
  // Utilities
  resetForm: () => void
  setDataFromXml: (data: AppointmentData) => void
}

const initialData = {
  baseData: {
    breed: 'cat',
  } satisfies Partial<AppointmentData['baseData']>,
  complementaryData: {
    indoorOutdoor: 'indoor',
  } satisfies Partial<AppointmentData['complementaryData']>,
} as AppointmentData

export const useBookAppointmentStore = create<BookAppointmentState>()(
  // persist(
     
    (set, get) => ({
      currentStep: 0,
      data: initialData,
      resetForm: () => {
        set({ currentStep: 0, data: initialData })
      },
      setBaseData: baseData => {
        set({
          data: {
            baseData,
            complementaryData: initialData.complementaryData,
          },
        })
      },
      setCatComplementaryData: catData => {
         
        set(state => ({
          data: {
            ...state.data,
            complementaryData: catData,
          },
        }))
      },
      setCurrentStep: step => {
        if (get().currentStep === step) return
        set({ currentStep: step })
      },
      setDogComplementaryData: dogData => {
         
        set(state => ({
          data: {
            ...state.data,
            complementaryData: dogData,
          },
        }))
      },
      setDataFromXml: (data: AppointmentData) => {
        set({ data });
      },
    }),
    // {
    //   name: 'book-appointment-storage',
    // },
  // ),
)
