export interface FormFieldModel {
    id: string;
    labelAr: string;
    labelFr: string;
    inputType: number; // 0: Text, 1: Number, 2: Dropdown, 3: Switch, 4: Checkbox, 5: DatePicker
    required: boolean;
    hintTextAr?: string;
    hintTextFr?: string;
    maxLength?: number;
    optionsAr?: string[] | null; 
    optionsFr?: string[] | null; 
  
  }
  