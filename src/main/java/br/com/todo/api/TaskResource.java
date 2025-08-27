package br.com.todo.api;

import br.com.todo.domain.Task;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;

@Path("/tasks")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class TaskResource {

    @GET
    public List<Task> list() {
        return Task.listAll();
    }

    @POST
    @Transactional
    public Response create(Task task) {
        if (task == null || task.title == null || task.title.isBlank()) {
            throw new BadRequestException("Title is required");
        }
        task.id = null;
        task.persist();
        return Response.status(Response.Status.CREATED).entity(task).build();
    }

    @PUT
    @Path("/{id}")
    @Transactional
    public Task update(@PathParam("id") Long id, Task dto) {
        Task t = Task.findById(id);
        if (t == null) throw new NotFoundException("Task not found");
        if (dto.title != null) t.title = dto.title;
        t.description = dto.description;
        t.done = dto.done;
        return t;
    }

    @DELETE
    @Path("/{id}")
    @Transactional
    public void delete(@PathParam("id") Long id) {
        if (!Task.deleteById(id)) throw new NotFoundException("Task not found");
    }

    @PUT
    @Path("/{id}/toggle")
    @Transactional
    public Task toggle(@PathParam("id") Long id) {
        Task t = Task.findById(id);
        if (t == null) throw new NotFoundException("Task not found");
        t.done = !t.done;
        return t;
    }
}
