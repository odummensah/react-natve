import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import profile from '@/assets/images/pic.jpg'

const index = () => {
  return (
    <SafeAreaView>
      {/* image */}
      <View className='items-center pt-10 shadow-md pb-8'>
        <Image source={profile}
        className='w-[15rem] h-[15rem] rounded-full'
        />
      </View>

    {/* form */}
      <View className='px-6 pt-8 pb-16'>
      {/* fullname */}
      <View className='mb-6'>
        <Text className='text-base font-medium text-gray-700 mb-2'>Full Name</Text>
        <TextInput 
        className='bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm'
        placeholder='Enter your Full Name '
        />
      </View>
      
       {/* user name */}
       <View className='mb-6'>
        <Text className='text-base font-medium text-gray-700 mb-2'>User Name</Text>
        <TextInput 
        className='bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm'
        placeholder='Enter your User Name'
        />
      </View>

        {/* email */}
       <View className='mb-6'>
        <Text className='text-base font-medium text-gray-700 mb-2'>Email</Text>
        <TextInput 
        className='bg-white border border-gray-300 rounded-xl px-4 py-3 shadow-sm'
        placeholder='Enter your Email address'
        />
      </View>
      </View>

      {/* button */}
      <TouchableOpacity className='bottom-8 left-6 right-6 bg-blue-600 rounded-xl py-4 px-4 items-center '>
        <Text className='text-white text-based font-semi-bold '>Save Changes</Text>
      </TouchableOpacity>
    </SafeAreaView>
    
  )
}

export default index

const styles = StyleSheet.create({})