export type ISelectDefaultItem = {
    name: string | number;
    value: string | number | object;
};

export type ISelectExtends = ISelectDefaultItem | object | string | number | boolean | null;

export type ISelectClassNames = {
    root?: string;
    label?: string;
    container?: string;
    valueContainer?: string;
    value?: string;
    dropdown?: string;
    dropdownContainer?: string;
    option?: string;
    optionActive?: string;
    arrow?: string;
    icon?: string;
    placeholder?: string;
};

export type ISelectBaseProps<T extends ISelectExtends> = {
    options: T[];
    classNames?: ISelectClassNames;
    placeholder?: string;
    label?: string;
    icon?: string | React.ReactNode;
    disabled?: boolean;
    disabledInput?: boolean;
    inputValue?: string;
    value: T | null | undefined;
    autoWidth?: boolean;
    render?: {
        arrow?: (() => JSX.Element) | false | null;
        label?: (() => JSX.Element) | false | null;
        valueContainer?: ((data: T | null | undefined) => JSX.Element) | false | null;
        value?: ((data: T | null | undefined) => JSX.Element) | false | null;
        container?: (() => JSX.Element) | false | null;
        dropdownContainer?: (data: T[]) => JSX.Element;
        option?: (data: T, active: boolean) => JSX.Element;
    };
    dropdownAnimation?: {
        timeout?: number;
        css?: {
            enter?: string;
            enterActive?: string;
            exit?: string;
            exitActive: string;
        };
    }
    onChangeInput?: (value: string) => void;
    onChange?: (value: T | null) => void;
};

export type iSelectParams<T extends ISelectExtends> = T extends ISelectDefaultItem
    ? {
          renderName?: 'name';
          renderKey?: 'value';
      }
    : T extends object
      ? {
            renderKey: keyof T;
            renderName: keyof T;
        }
      : {
        renderKey?: any;
        renderName?: any;
      };

export type ISelectProps<T extends ISelectExtends> = ISelectBaseProps<T> & iSelectParams<T>;
