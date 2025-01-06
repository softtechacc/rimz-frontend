import { useEffect, useState } from "react";
import { ITheme } from "shared/providers/theme/context/types"

export interface ILocalSettings {
    theme: ITheme | null;
}

export const useLocalSettings = () => {
    const [settings, setSettings] = useState<ILocalSettings>({ 
        theme: "light",
    });
    const [inited, setInited] = useState(false);

    const changeField = <K extends keyof ILocalSettings>(key: K, value: ILocalSettings[K]) => {
        setSettings({ ...settings, [key]: value });
    }

    useEffect(() => {
        try {
            const state = localStorage.getItem('localSettings');
            if(state) {
                const json = JSON.parse(state) as ILocalSettings;
                json.theme = json.theme || settings.theme;
                setSettings(json);
            }
        } catch (error) {
            localStorage.setItem('localSettings', JSON.stringify(settings));   
        } finally {
            setInited(true);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('localSettings', JSON.stringify(settings))
    }, [settings]);

    return [{ ...settings, inited }, changeField] as const;
}