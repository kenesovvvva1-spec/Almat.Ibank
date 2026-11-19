import { useNavigation } from '@react-navigation/native';
import { Nav } from './types';

export const useNav = () => useNavigation<Nav>();
