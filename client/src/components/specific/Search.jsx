import {
  Dialog,
  DialogTitle,
  InputAdornment,
  List,
  Stack,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useInputValidation } from "6pp";
import { Search as SearchIcon } from "@mui/icons-material";
import UserItem from "../shared/UserItem";
import { useDispatch, useSelector } from "react-redux";
import { setIsSearch } from "../../redux/reducers/misc";
import { useLazySearchUserQuery, useSendFriendRequestMutation } from "../../redux/api/api.js";
import toast from "react-hot-toast";
import { useAsyncMutation } from "../../hooks/hooks.jsx";

const Search = () => {
  const dispatch = useDispatch();

  const { isSearch } = useSelector(state => state.misc)
  const search = useInputValidation("");
  
  const [searchUsers] = useLazySearchUserQuery();
  const [sendFriendRequest,isLoadingSendFriendRequest] = useAsyncMutation(useSendFriendRequestMutation);

  const [users, setUsers] = useState([]);

  const addFriendHandler = async (id) => {
    console.log(id);
    await sendFriendRequest("Sending Friend Request...", {userId: id});
    
  };

  const searchHandlerClose = () => dispatch(setIsSearch(false));

  useEffect(() => {
    const timeOutId = setTimeout(() => {
      searchUsers(search.value).then(({data}) => setUsers(data.users)).catch((error) => console.log(error));
      
    }, 1000)
  
    return () => {
      clearTimeout(timeOutId);
    }
  }, [search.value])
  
  return (
    <Dialog open={isSearch} onClose={searchHandlerClose}>
      <Stack p={"2rem"} direction={"column"} width={"25rem"}>
        <DialogTitle textAlign={"center"}>Find People</DialogTitle>
        <TextField
          label=""
          value={search.value}
          onChange={search.changeHandler}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <List>
          {users.map((user) => (
            <UserItem
              user={user}
              key={user._id}
              handler={addFriendHandler}
              handlerIsLoading={isLoadingSendFriendRequest}
            />
          ))}
        </List>
      </Stack>
    </Dialog>
  );
};

export default Search;
