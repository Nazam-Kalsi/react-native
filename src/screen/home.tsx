import React from 'react'
import { useUsb } from '../context/serialPort'
import { Text, ToastAndroid, TouchableOpacity, View } from 'react-native';

function Home() {
    const { connect,usb,disconnect } = useUsb();

    const requestAccess = async()=>{
        if(usb){
            await disconnect();
            ToastAndroid.show("Disconnected",ToastAndroid.SHORT);
            return;
        }
        await connect();
        ToastAndroid.show("Connected",ToastAndroid.SHORT);
    }
  return (
    <View className='flex items-center justify-center h-full'>
         <TouchableOpacity     
   onPress={requestAccess} className={`bg-gray-200 p-4 rounded-lg flex justify-center`}>        
          <Text className={`text-lg font-semibold`}>{usb?'Disonnect':"Connect"}</Text>        
      </TouchableOpacity>
      {usb && <Text>
        {JSON.stringify(usb)}
      </Text>}
    </View>
  )
}

export default Home