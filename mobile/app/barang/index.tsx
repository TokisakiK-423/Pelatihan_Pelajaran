import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { TextInput, FAB, Card, Button, Portal, Dialog, Text, Snackbar } from 'react-native-paper';
import axios from "axios";
import { Strings } from '@/constants/strings';
import { FormatRupiah } from '@/utils/scripts';


export default function BarangViewPage() {
  const [visible, setVisible] = useState(false); // dialog visibility state

  const showDialog = () => setVisible(true);
  const hideDialog = () => setVisible(false);

  const [data, setData] = useState<{ id: number; kode: string; nama: string; harga: number; satuan: string; }[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<typeof data>([]);

  // id barang
  const [id, setId] = useState(0);

  // utk menampilkan pesan hapus data 
  const message = useRef("");

  // untuk respon delete (jadikan ref karena update otomatis tanpa render ulang)
  const messageResponse = useRef("");

  // Snackbar visibility state
  const [visibleSnackbar, setVisibleSnackbar] = useState(false);

  // hide snackbar function
  const hideSnackbar = () => setVisibleSnackbar(false);

  const getDataBarang = async () => {
    try {
      const response = await axios.get(Strings.api_barang);
      setData(response.data.barang);  // menyimpan data ke state
    } catch (error) {
      console.error("❌ Gagal ambil data:", error);
    }
  };

  // hapus data
  const deleteDataBarang = async () => {
      const response = await axios.delete(`${Strings.api_barang}/${id}`);
      messageResponse.current = response.data.message; // set pesan untuk snackbar
      console.log(response.data.message);
      setVisibleSnackbar(true);
      // refresh data after deletion
      getDataBarang();
      hideDialog();
   
  };

  const setMessage = (text: string) => {
    message.current = "Serius Data Barang : " + text + " Ingin Dihapus Bro/Mbak ?";
  };

  useEffect(() => {
    getDataBarang();
  }, []);

  useEffect(() => {
    if (search.toLowerCase().trim() !== "") {
      const filter_data = data.filter((item) => {
        const nama = item.nama.replace(/\s+/g, "").toLowerCase();
        const harga = String(item.harga).toLowerCase();
        return (
          nama.includes(search.replace(/\s+/g, "").toLowerCase()) ||
          harga.includes(search.toLowerCase())
        );
      });
      setFilter(filter_data);
    } else {
      setFilter(data);
    }
  }, [search, data]);

  return (
    <View style={styles.container}>
      <Text style={[styles.headerText]}>Halaman View Barang</Text>

      <TextInput
        label="Cari data barang ya Broo"
        value={search}
        onChangeText={(text) => setSearch(text)}
        right={
          <TextInput.Icon
            icon={() => (
              <MaterialIcons
                name="search"
                size={24}
                color="#a51c31"
                onPress={() => console.log('Search')}
              />
            )}
          />
        }
        style={styles.input}
      />

      <FlatList
        style={{ backgroundColor: '#a51c31' }}
        data={filter}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <Card key={item.id} style={styles.card}>
            <Card.Title
              title={item.nama}
              subtitle={FormatRupiah(item.harga)} // convert number to string
              titleStyle={{ fontSize: 20 }}
            />
            <Card.Actions>
              <Button onPress={() => { setId(item.id); showDialog(); setMessage(item.nama); }}>
                <MaterialIcons name='delete' size={24} color="#a51c31" />
              </Button>
              <Button style={{ backgroundColor: '#a51c31' }}
                onPress={() => console.log('Edit')}>
                <MaterialIcons name='edit' size={24} color="#fff" />
              </Button>
            </Card.Actions>
          </Card>
        )}
      />

      <FAB
        icon="plus"
        color="#FFF"
        mode="flat"
        size="medium"
        style={styles.fab}
        onPress={() => console.log('FAB terTertekan')}
      />

      {/* dialog hapus data */}
      <Portal>
        <Dialog visible={visible} onDismiss={hideDialog}>
          <Dialog.Title>! Ini Pesan Bro</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{message.current}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={deleteDataBarang}>Gas Aja</Button>
            <Button onPress={hideDialog}>Jangan Dong</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* area snackbar response */}
      <Snackbar
        visible={visibleSnackbar}
        onDismiss={hideSnackbar}
      >
        {messageResponse.current}
      </Snackbar>
    </View>
  );
}

const size = 20;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    width: '100%',
    backgroundColor: '#FFF',
  },
  headerText: {
    backgroundColor: '#a51c31',
    fontSize: size,
    color: 'white',
    textAlign: 'center',
    fontFamily: 'Arial',
    paddingVertical: 20,
  },
  input: {
    backgroundColor: '#FFF',
    marginTop: 10,
  },
  fab: {
    position: 'absolute',
    margin: 20,
    right: 0,
    bottom: 0,
    backgroundColor: 'blue',
  },
  card: {
    margin: 20
  }
});
