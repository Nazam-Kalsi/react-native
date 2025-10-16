// import React, {
//   createContext,
//   useContext,
//   useRef,
//   useState,
// //   useEffect,
// } from 'react';
// import { ToastAndroid } from 'react-native';
// import {
//   Parity,
//   UsbSerial,
//   UsbSerialManager,
// } from 'react-native-usb-serialport-for-android';

// type UsbContextState = {
//   usb: UsbSerial | null;
//   isConnected: boolean;
//     connect: () => any;
//   disconnect: () => Promise<void>;
// };

// const SerialPort = createContext<UsbContextState | undefined>(undefined);

// export const useUsb = (): UsbContextState => {
//   const ctx = useContext(SerialPort);
//   if (!ctx) throw new Error('useUsb must be used within UsbProvider');
//   return ctx;
// };

// export const UsbProvider = ({ children }: { children: React.ReactNode }) => {
//   const usbRef = useRef<UsbSerial | null>(null);
//   const [isConnected, setIsConnected] = useState<boolean>(false);

//   const connect = async () => {
//     try {
//       const devices = await UsbSerialManager.list();
//       console.log('devices: ', devices);
//       if (!devices.length) {
//         ToastAndroid.show(' No USB devices found', ToastAndroid.SHORT);
//         return;
//       }
//       const granted = await UsbSerialManager.tryRequestPermission(
//         devices[0].deviceId,
//       );
//       if (granted) {
//         const serialport = await UsbSerialManager.open(devices[0].deviceId, {
//           baudRate: 115200,
//           parity: Parity.None,
//           dataBits: 8,
//           stopBits: 1,
//         });
//         usbRef.current = serialport;
//         setIsConnected(true);
//         console.log('usbSerialport: ', usbRef.current);
//         return {success:true};
//       } else {
//         // ToastAndroid.show('USB permission denied', ToastAndroid.SHORT);
//         return {success:false};
//       }
//     } catch (err) {
//       console.error(err);
//       ToastAndroid.show('Some error occured', ToastAndroid.SHORT);

//     }
//   };

//   const disconnect = async () => {
//     if (usbRef.current) {
//       try {
//         await usbRef.current.close();
//       } catch {}
//       usbRef.current = null;
//     }
//     setIsConnected(false);
//   };

//   //   useEffect(() => {
//   //     const onDisconnect = (e:any) => {
//   //       if (usbRef.current && e.device === usbRef.current) {
//   //         usbRef.current = null;
//   //         setIsConnected(false);
//   //       }
//   //     };
//   //     // navigator.usb.addEventListener("disconnect", onDisconnect);
//   //     // return () => navigator.usb.removeEventListener("disconnect", onDisconnect);
//   //   }, []);

//   return (
//     <SerialPort.Provider
//       value={{
//         usb: usbRef.current,
//         isConnected,
//         connect,
//         disconnect,
//       }}
//     >
//       {children}
//     </SerialPort.Provider>
//   );
// };



import React, {
  createContext,
  useContext,
  useRef,
  useState,
  //   useEffect,
} from 'react';
import { ToastAndroid } from 'react-native';
import {
  Parity,
  UsbSerial,
  UsbSerialManager,
} from 'react-native-usb-serialport-for-android';

type serialPortT = {
  isConnected: boolean;
  usb: UsbSerial | null;
  connect: () => any;
  disconnect: () => Promise<void>;
};

const SerialPort = createContext<serialPortT | undefined>(undefined);

export const useUsb = ():serialPortT => {
  const ctx = useContext(SerialPort);
  if (!ctx) throw new Error('useUsb must be used within UsbProvider');
  return ctx;
}

export const SerialPortProvider = ({ children }: { children: React.ReactNode }) => {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const usbRef = useRef<UsbSerial | null>(null);
  const connect = async() => {
    try {
      const devices = await UsbSerialManager.list();
      console.log('devices: ', devices);
      if (!devices.length) {
        ToastAndroid.show(' No USB devices found', ToastAndroid.SHORT);
        return;
      }
      const granted = await UsbSerialManager.tryRequestPermission(
        devices[0].deviceId,
      );
      if (granted) {
        const serialport = await UsbSerialManager.open(devices[0].deviceId, {
          baudRate: 9600,
          parity: Parity.None,
          dataBits: 8,
          stopBits: 1,
        });
        usbRef.current = serialport;
        setIsConnected(true);
        console.log('usbSerialport: ', usbRef.current);
        return { success: true };
      } else {
        // ToastAndroid.show('USB permission denied', ToastAndroid.SHORT);
        return { success: false };
      }
    } catch (err) {
      console.error(err);
      ToastAndroid.show('Some error occured', ToastAndroid.SHORT);
    }
  };

  const disconnect = async() => {
    try {
      if(!usbRef.current)return;
         await usbRef.current.close();
          usbRef.current = null;
          setIsConnected(false);
    } catch (err) {
      console.error(err);
      ToastAndroid.show('Some error occured', ToastAndroid.SHORT);
    }
  }

  return (
    <SerialPort.Provider 
    value={{
        usb: usbRef.current,
        isConnected,
        connect,
        disconnect,
      }}>
    {children}
    </SerialPort.Provider>

  )
};
