import mitt from 'mitt';

type Events = {
  taskCreated: void;
};

const emitter = mitt<Events>();

export default emitter;